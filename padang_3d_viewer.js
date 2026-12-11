/**
 * Kota Padang 4D Flood + 3D Building Exposure Viewer (MapLibre GL JS + PMTiles)
 * -----------------------------------------------------------------------------
 * 100% static / client-side WebGL 3D viewer:
 *   - Free 3D Topography: AWS Mapzen Terrarium DEM tiles (zero API keys)
 *   - Animated Flood Wave: 23 subgrid SFINCS RP100 WebP frames (0h -> 48h)
 *   - 318,040 TUM GlobalBuildingAtlas LoD1 3D buildings via Cloud-Native PMTiles
 *   - Two-tone vertical 3D building extrusion: shows the rising flood waterline
 *     physically climbing each building's wall from 0 -> min(building_h, depth(t))
 *   - Click any 3D building to inspect height, flood ratio, and its 48h hydrograph
 */
(function (global) {
  'use strict';

  let map3d = null;
  let manifest = null;
  let protocolRegistered = false;
  let currentFrameIdx = 0;
  let isPlaying = false;
  let playTimer = null;
  let playIntervalMs = 700;
  let colorMode = 'bnpb'; // 'bnpb' | 'waterline'
  let floodOpacity = 0.70;
  let terrainExag = 1.0;
  let activeBasemap3d = 'google-sat';
  let framePreloaded = false;
  let activePopup = null;

  const AVAILABLE_3D_REGIONS = new Set(['Kota_Padang']);

  const BASEMAPS_3D = {
    'google-sat': {
      tiles: ['https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'],
      attribution: '&copy; Google Satellite'
    },
    'google-hybrid': {
      tiles: ['https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'],
      attribution: '&copy; Google Hybrid'
    },
    'esri-sat': {
      tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
      attribution: '&copy; Esri World Imagery'
    },
    'carto-dark': {
      tiles: ['https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png'],
      attribution: '&copy; OpenStreetMap &copy; CARTO'
    }
  };

  function esc(v) {
    if (v === null || v === undefined) return '';
    return String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtInt(n) {
    return Number(n || 0).toLocaleString('id-ID');
  }

  function resolveUrl(relPath) {
    return new URL(relPath, window.location.href).href;
  }

  // Build MapLibre expression for flood depth in meters at active frame field (stored in cm)
  function depthMetersExpr(field) {
    return ['/', ['coalesce', ['get', field], 0], 100];
  }

  function buildingHeightExpr() {
    return ['max', 2.0, ['coalesce', ['get', 'h'], 4.0]];
  }

  function floodedWallColorExpr(field) {
    const dM = depthMetersExpr(field);
    const hM = buildingHeightExpr();
    if (colorMode === 'waterline') {
      return [
        'case',
        ['>=', dM, hM], '#a855f7',     // Submerged full height -> violet warning
        ['>', dM, 1.50], '#0284c7',    // Deep floodwater -> deep electric blue
        ['>=', dM, 0.76], '#0ea5e9',   // Moderate floodwater -> vivid sky blue
        '#38bdf8'                      // Shallow waterline -> bright cyan
      ];
    }
    // Perka BNPB No. 02/2012 + Full-submergence alert
    return [
      'case',
      ['>=', dM, hM], '#a855f7',       // Submerged (depth >= building height)
      ['>', dM, 1.50], '#ef4444',      // Tinggi (> 1.50 m)
      ['>=', dM, 0.76], '#facc15',     // Sedang (0.76 - 1.50 m)
      '#22c55e'                        // Rendah (0.15 - 0.76 m)
    ];
  }

  function dryUpperColorExpr() {
    return [
      'interpolate', ['linear'], buildingHeightExpr(),
      2, '#cbd5e1',
      6, '#dbe4f0',
      14, '#e2e8f0',
      28, '#f8fafc'
    ];
  }

  function buildBuildingSparklineSvg(props, frames, activeIdx) {
    const W = 236;
    const H = 56;
    const padL = 22;
    const padR = 6;
    const padT = 8;
    const padB = 14;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const bldgH = Math.max(2, Number(props.h || 4));
    const vals = frames.map(f => Number(props[f.field] || 0) / 100);
    const maxVal = Math.max(1.8, ...vals, Math.min(bldgH, 4.5));

    const pts = vals.map((v, i) => {
      const x = padL + (i / Math.max(1, frames.length - 1)) * plotW;
      const y = padT + plotH - (Math.min(v, maxVal) / maxVal) * plotH;
      return [x, y];
    });

    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const areaD = `${lineD} L${pts[pts.length - 1][0].toFixed(1)},${(padT + plotH).toFixed(1)} L${padL},${(padT + plotH).toFixed(1)} Z`;

    const ax = pts[activeIdx]?.[0] ?? padL;
    const ay = pts[activeIdx]?.[1] ?? (padT + plotH);

    // Optional roof height reference line if within plot range
    let roofLine = '';
    if (bldgH <= maxVal * 1.05) {
      const ry = padT + plotH - (Math.min(bldgH, maxVal) / maxVal) * plotH;
      roofLine = `<line x1="${padL}" y1="${ry.toFixed(1)}" x2="${W - padR}" y2="${ry.toFixed(1)}" stroke="#a855f7" stroke-width="1" stroke-dasharray="3,2"/><text x="${W - padR}" y="${Math.max(8, ry - 2).toFixed(1)}" text-anchor="end" fill="#d8b4fe" font-size="8">Atap ${bldgH.toFixed(1)}m</text>`;
    }

    return `
      <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block;margin-top:4px;">
        <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="rgba(15,23,42,0.55)" rx="3"/>
        ${roofLine}
        <path d="${areaD}" fill="rgba(56,189,248,0.24)"/>
        <path d="${lineD}" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="${ax.toFixed(1)}" y1="${padT}" x2="${ax.toFixed(1)}" y2="${padT + plotH}" stroke="#facc15" stroke-width="1" stroke-dasharray="2,2"/>
        <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.2" fill="#facc15" stroke="#0f172a" stroke-width="1"/>
        <text x="${padL - 3}" y="${padT + 5}" text-anchor="end" fill="#94a3b8" font-size="8">${maxVal.toFixed(1)}m</text>
        <text x="${padL - 3}" y="${padT + plotH}" text-anchor="end" fill="#94a3b8" font-size="8">0</text>
        <text x="${padL}" y="${H - 2}" fill="#94a3b8" font-size="8">0j</text>
        <text x="${padL + plotW / 2}" y="${H - 2}" text-anchor="middle" fill="#94a3b8" font-size="8">24j</text>
        <text x="${W - padR}" y="${H - 2}" text-anchor="end" fill="#94a3b8" font-size="8">48j</text>
      </svg>
    `;
  }

  function applyFrame(idx) {
    if (!manifest || !manifest.frames || !manifest.frames.length) return;
    currentFrameIdx = Math.max(0, Math.min(manifest.frames.length - 1, idx));
    const frame = manifest.frames[currentFrameIdx];
    const field = frame.field;

    // 1. Update slider & live exposure dashboard
    const slider = document.getElementById('v3d-time-slider');
    if (slider) slider.value = String(currentFrameIdx);

    const hrEl = document.getElementById('v3d-hour-label');
    if (hrEl) hrEl.textContent = frame.label;

    const phEl = document.getElementById('v3d-phase-badge');
    if (phEl) {
      phEl.textContent = frame.phase || '';
      phEl.className = `v3d-phase-badge ${frame.hour === manifest.peak_hour ? 'is-peak' : ''}`;
    }

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('v3d-stat-area', `${frame.flooded_km2.toFixed(1)} km\u00b2`);
    setTxt('v3d-stat-bldg', fmtInt(frame.flooded_buildings));
    setTxt('v3d-stat-rendah', fmtInt(frame.rendah_buildings));
    setTxt('v3d-stat-sedang', fmtInt(frame.sedang_buildings));
    setTxt('v3d-stat-tinggi', fmtInt(frame.tinggi_buildings));
    setTxt('v3d-stat-submerged', fmtInt(frame.submerged_buildings));

    if (!map3d || !map3d.isStyleLoaded()) return;

    // 2. Swap draped SFINCS flood WebP frame on 3D terrain
    const imgSrc = map3d.getSource('padang-flood-wave');
    if (imgSrc && typeof imgSrc.updateImage === 'function') {
      imgSrc.updateImage({
        url: resolveUrl(frame.path),
        coordinates: manifest.frame_coordinates
      });
    }

    // 3. Dynamically update two-tone vertical waterline on all 318k 3D buildings (GPU expression!)
    const dM = depthMetersExpr(field);
    const hM = buildingHeightExpr();
    const waterTop = ['min', hM, dM];
    const isWet = ['>=', ['coalesce', ['get', field], 0], 15];

    if (map3d.getLayer('buildings-flooded-part')) {
      map3d.setFilter('buildings-flooded-part', isWet);
      map3d.setPaintProperty('buildings-flooded-part', 'fill-extrusion-height', waterTop);
      map3d.setPaintProperty('buildings-flooded-part', 'fill-extrusion-color', floodedWallColorExpr(field));
    }

    if (map3d.getLayer('buildings-dry-part')) {
      map3d.setPaintProperty('buildings-dry-part', 'fill-extrusion-base', ['case', isWet, waterTop, 0]);
      map3d.setPaintProperty('buildings-dry-part', 'fill-extrusion-height', hM);
      map3d.setPaintProperty('buildings-dry-part', 'fill-extrusion-color', dryUpperColorExpr());
    }
  }

  function preloadFrames() {
    if (framePreloaded || !manifest) return;
    framePreloaded = true;
    manifest.frames.forEach(fr => {
      const img = new Image();
      img.src = resolveUrl(fr.path);
    });
  }

  function setPlaying(play) {
    isPlaying = play;
    const btn = document.getElementById('v3d-btn-play');
    if (btn) {
      btn.innerHTML = play
        ? '<i class="fa-solid fa-pause"></i><span>Pause</span>'
        : '<i class="fa-solid fa-play"></i><span>Putar</span>';
      btn.classList.toggle('is-playing', play);
    }
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    if (play && manifest) {
      preloadFrames();
      playTimer = setInterval(() => {
        const nextIdx = (currentFrameIdx + 1) % manifest.frames.length;
        applyFrame(nextIdx);
      }, playIntervalMs);
    }
  }

  function switchBasemap3d(key) {
    activeBasemap3d = key;
    if (!map3d || !BASEMAPS_3D[key]) return;
    const src = map3d.getSource('basemap-3d');
    if (src && typeof src.setTiles === 'function') {
      src.setTiles(BASEMAPS_3D[key].tiles);
    }
  }

  function initMapLibre3D() {
    if (map3d) {
      map3d.resize();
      return;
    }
    if (typeof maplibregl === 'undefined' || typeof pmtiles === 'undefined') {
      alert('Library MapLibre GL JS / PMTiles belum termuat. Pastikan koneksi internet aktif.');
      return;
    }
    if (typeof PADANG_3D_MANIFEST === 'undefined' || !PADANG_3D_MANIFEST) {
      alert('Data 3D Kota Padang (padang_3d_manifest.js) tidak ditemukan.');
      return;
    }
    manifest = PADANG_3D_MANIFEST;

    // Warn cleanly if user opened raw multi-file index.html via file:// (PMTiles Range Requests need HTTP/HTTPS)
    const fileWarn = document.getElementById('v3d-file-warn');
    if (fileWarn) {
      fileWarn.hidden = window.location.protocol !== 'file:';
    }

    if (!protocolRegistered) {
      const protocol = new pmtiles.Protocol();
      maplibregl.addProtocol('pmtiles', protocol.tile);
      protocolRegistered = true;
    }

    // Configure timeline slider & region subtitle
    const slider = document.getElementById('v3d-time-slider');
    if (slider) {
      slider.min = '0';
      slider.max = String(manifest.frames.length - 1);
      slider.value = String(manifest.peak_frame_index || 10);
    }

    const regionEl = document.getElementById('v3d-region-name');
    if (regionEl && manifest.region) {
      regionEl.textContent = manifest.region;
    }

    const startCam = manifest.camera_presets[1] || manifest.camera_presets[0];
    const startFrameIdx = manifest.peak_frame_index ?? 9;
    const startFrame = manifest.frames[startFrameIdx];
    const pmtilesAbsUrl = resolveUrl(manifest.pmtiles_path);

    map3d = new maplibregl.Map({
      container: 'map-3d',
      center: startCam.center,
      zoom: startCam.zoom,
      pitch: startCam.pitch,
      bearing: startCam.bearing,
      maxPitch: 78,
      antialias: true,
      style: {
        version: 8,
        sources: {
          'basemap-3d': {
            type: 'raster',
            tiles: BASEMAPS_3D[activeBasemap3d].tiles,
            tileSize: 256,
            attribution: BASEMAPS_3D[activeBasemap3d].attribution
          },
          'terrain-dem': {
            type: 'raster-dem',
            tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
            encoding: 'terrarium',
            tileSize: 256,
            maxzoom: 15,
            attribution: 'Terrain &copy; Mapzen / AWS Open Data'
          },
          'padang-flood-wave': {
            type: 'image',
            url: resolveUrl(startFrame.path),
            coordinates: manifest.frame_coordinates
          },
          'padang-buildings': {
            type: 'vector',
            url: `pmtiles://${pmtilesAbsUrl}`,
            attribution: '3D Buildings &copy; TUM GlobalBuildingAtlas (LoD1)'
          }
        },
        sky: {
          'sky-color': '#0f172a',
          'horizon-color': '#1e3a8a',
          'fog-color': '#0f172a',
          'sky-horizon-blend': 0.5,
          'horizon-fog-blend': 0.65,
          'fog-ground-blend': 0.75
        },
        terrain: {
          source: 'terrain-dem',
          exaggeration: terrainExag
        },
        layers: [
          {
            id: 'basemap-layer',
            type: 'raster',
            source: 'basemap-3d'
          },
          {
            id: 'hillshade-layer',
            type: 'hillshade',
            source: 'terrain-dem',
            paint: {
              'hillshade-exaggeration': 0.35,
              'hillshade-shadow-color': '#020617',
              'hillshade-highlight-color': '#f8fafc'
            }
          },
          {
            id: 'padang-flood-layer',
            type: 'raster',
            source: 'padang-flood-wave',
            paint: {
              'raster-opacity': floodOpacity,
              'raster-fade-duration': 0
            }
          },
          // Lower flooded portion of each 3D building (rising waterline!)
          {
            id: 'buildings-flooded-part',
            type: 'fill-extrusion',
            source: 'padang-buildings',
            'source-layer': manifest.source_layer,
            minzoom: 12.5,
            filter: ['>=', ['coalesce', ['get', startFrame.field], 0], 15],
            paint: {
              'fill-extrusion-base': 0,
              'fill-extrusion-height': ['min', buildingHeightExpr(), depthMetersExpr(startFrame.field)],
              'fill-extrusion-color': floodedWallColorExpr(startFrame.field),
              'fill-extrusion-opacity': 0.96,
              'fill-extrusion-vertical-gradient': true
            }
          },
          // Upper dry portion of every 3D building (sits cleanly above waterline!)
          {
            id: 'buildings-dry-part',
            type: 'fill-extrusion',
            source: 'padang-buildings',
            'source-layer': manifest.source_layer,
            minzoom: 12.5,
            paint: {
              'fill-extrusion-base': [
                'case',
                ['>=', ['coalesce', ['get', startFrame.field], 0], 15],
                ['min', buildingHeightExpr(), depthMetersExpr(startFrame.field)],
                0
              ],
              'fill-extrusion-height': buildingHeightExpr(),
              'fill-extrusion-color': dryUpperColorExpr(),
              'fill-extrusion-opacity': 0.92,
              'fill-extrusion-vertical-gradient': true
            }
          }
        ]
      }
    });

    map3d.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
    map3d.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');

    map3d.on('load', () => {
      applyFrame(startFrameIdx);
      preloadFrames();
    });

    // Click any 3D building to inspect height vs. flood depth & 48h hydrograph
    const handleBuildingClick = (e) => {
      const feat = e.features && e.features[0];
      if (!feat) return;
      const p = feat.properties || {};
      const fr = manifest.frames[currentFrameIdx];
      const bldgH = Number(p.h || 4);
      const curD = Number(p[fr.field] || 0) / 100;
      const peakD = Number(p.dm || 0) / 100;
      const pctSub = Math.min(100, (curD / Math.max(0.5, bldgH)) * 100);

      let statusLabel = 'Aman (Kering)';
      let statusColor = '#94a3b8';
      if (curD >= bldgH && curD >= 0.15) {
        statusLabel = 'Potensi Tenggelam Penuh';
        statusColor = '#c084fc';
      } else if (curD > 1.50) {
        statusLabel = 'Bahaya Tinggi (>1,50 m)';
        statusColor = '#f87171';
      } else if (curD >= 0.76) {
        statusLabel = 'Bahaya Sedang (0,76-1,50 m)';
        statusColor = '#facc15';
      } else if (curD >= 0.15) {
        statusLabel = 'Bahaya Rendah (<0,76 m)';
        statusColor = '#4ade80';
      }

      const sparkSvg = buildBuildingSparklineSvg(p, manifest.frames, currentFrameIdx);
      const html = `
        <div class="v3d-popup">
          <div class="v3d-popup-head">
            <span><i class="fa-solid fa-building"></i> Bangunan 3D (TUM GBA)</span>
            <span class="v3d-popup-pill" style="color:${statusColor};border-color:${statusColor}66;background:${statusColor}20;">${esc(statusLabel)}</span>
          </div>
          <div class="v3d-popup-grid">
            <div><span>Tinggi Bangunan</span><strong>${bldgH.toFixed(1)} m</strong></div>
            <div><span>Genangan (${esc(fr.label)})</span><strong>${curD >= 0.15 ? `${curD.toFixed(2)} m` : '0,00 m'}</strong></div>
            <div><span>Rasio Tinggi Air</span><strong>${curD >= 0.15 ? `${pctSub.toFixed(0)}% tinggi` : '0%'}</strong></div>
            <div><span>Puncak RP100</span><strong>${peakD >= 0.15 ? `${peakD.toFixed(2)} m` : '0,00 m'}</strong></div>
          </div>
          <div class="v3d-popup-chart-lbl">Hidrograf Kedalaman Banjir di Bangunan Ini (0-48 Jam)</div>
          ${sparkSvg}
        </div>
      `;
      if (activePopup) activePopup.remove();
      activePopup = new maplibregl.Popup({ maxWidth: '275px', className: 'v3d-maplibre-popup' })
        .setLngLat(e.lngLat)
        .setHTML(html)
        .addTo(map3d);
    };

    map3d.on('click', 'buildings-flooded-part', handleBuildingClick);
    map3d.on('click', 'buildings-dry-part', handleBuildingClick);
    ['buildings-flooded-part', 'buildings-dry-part'].forEach(lid => {
      map3d.on('mouseenter', lid, () => { map3d.getCanvas().style.cursor = 'pointer'; });
      map3d.on('mouseleave', lid, () => { map3d.getCanvas().style.cursor = ''; });
    });
  }

  function populateHeader3dDropdown() {
    const sel = document.getElementById('header-3d-select');
    if (!sel) return;
    sel.innerHTML = '<option value="">Tampilan 3D</option>';

    const kabList = (typeof FLOOD_LAYERS_MANIFEST !== 'undefined' && FLOOD_LAYERS_MANIFEST?.kab_kota_list)
      ? FLOOD_LAYERS_MANIFEST.kab_kota_list
      : [{ slug: 'Kota_Padang', name: 'Kota Padang' }];

    // Put available 3D regions first, then remaining Kabupaten/Kota alphabetically as coming soon
    const sorted = [...kabList].sort((a, b) => {
      const avA = AVAILABLE_3D_REGIONS.has(a.slug) ? 0 : 1;
      const avB = AVAILABLE_3D_REGIONS.has(b.slug) ? 0 : 1;
      if (avA !== avB) return avA - avB;
      return a.name.localeCompare(b.name, 'id');
    });

    sorted.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.slug;
      if (AVAILABLE_3D_REGIONS.has(item.slug)) {
        opt.textContent = item.name;
      } else {
        opt.textContent = `${item.name} (coming soon)`;
        opt.disabled = true;
      }
      sel.appendChild(opt);
    });
  }

  function open3DModal(regionSlug = 'Kota_Padang', regionLabel = 'Kota Padang') {
    const modal = document.getElementById('viewer-3d-overlay');
    const wrap = document.getElementById('header-3d-wrap');
    const sel = document.getElementById('header-3d-select');
    const regionEl = document.getElementById('v3d-region-name');
    if (!modal) return;
    if (regionEl && regionLabel) regionEl.textContent = regionLabel;
    if (sel && regionSlug) sel.value = regionSlug;
    modal.hidden = false;
    wrap?.classList.add('is-active-tool');
    requestAnimationFrame(() => initMapLibre3D());
  }

  function close3DModal() {
    setPlaying(false);
    const modal = document.getElementById('viewer-3d-overlay');
    const wrap = document.getElementById('header-3d-wrap');
    const sel = document.getElementById('header-3d-select');
    if (modal) modal.hidden = true;
    wrap?.classList.remove('is-active-tool');
    if (sel) sel.value = '';
  }

  function wireUI() {
    populateHeader3dDropdown();

    document.getElementById('header-3d-select')?.addEventListener('change', (e) => {
      const slug = e.target.value;
      if (!slug) {
        close3DModal();
        return;
      }
      if (AVAILABLE_3D_REGIONS.has(slug)) {
        const label = e.target.selectedOptions[0]?.textContent || 'Kota Padang';
        open3DModal(slug, label);
      }
    });

    document.getElementById('v3d-btn-close')?.addEventListener('click', close3DModal);

    document.getElementById('v3d-btn-play')?.addEventListener('click', () => setPlaying(!isPlaying));
    document.getElementById('v3d-btn-prev')?.addEventListener('click', () => {
      setPlaying(false);
      if (manifest) applyFrame((currentFrameIdx - 1 + manifest.frames.length) % manifest.frames.length);
    });
    document.getElementById('v3d-btn-next')?.addEventListener('click', () => {
      setPlaying(false);
      if (manifest) applyFrame((currentFrameIdx + 1) % manifest.frames.length);
    });
    document.getElementById('v3d-btn-peak')?.addEventListener('click', () => {
      setPlaying(false);
      if (manifest) applyFrame(manifest.peak_frame_index);
    });

    document.getElementById('v3d-time-slider')?.addEventListener('input', (e) => {
      setPlaying(false);
      applyFrame(Number(e.target.value));
    });

    document.getElementById('v3d-speed-select')?.addEventListener('change', (e) => {
      playIntervalMs = Number(e.target.value) || 700;
      if (isPlaying) setPlaying(true);
    });

    document.getElementById('v3d-color-mode')?.addEventListener('change', (e) => {
      colorMode = e.target.value;
      applyFrame(currentFrameIdx);
    });

    document.getElementById('v3d-basemap-select')?.addEventListener('change', (e) => {
      switchBasemap3d(e.target.value);
    });

    document.getElementById('v3d-exag-slider')?.addEventListener('input', (e) => {
      terrainExag = Number(e.target.value);
      const out = document.getElementById('v3d-exag-val');
      if (out) out.textContent = `${terrainExag.toFixed(1)}x`;
      if (map3d) map3d.setTerrain({ source: 'terrain-dem', exaggeration: terrainExag });
    });

    document.getElementById('v3d-opacity-slider')?.addEventListener('input', (e) => {
      const pct = Number(e.target.value);
      floodOpacity = pct / 100;
      const out = document.getElementById('v3d-opacity-val');
      if (out) out.textContent = `${pct}%`;
      if (map3d && map3d.getLayer('padang-flood-layer')) {
        map3d.setPaintProperty('padang-flood-layer', 'raster-opacity', floodOpacity);
      }
    });

    document.getElementById('v3d-toggle-buildings')?.addEventListener('change', (e) => {
      const vis = e.target.checked ? 'visible' : 'none';
      if (map3d) {
        if (map3d.getLayer('buildings-flooded-part')) map3d.setLayoutProperty('buildings-flooded-part', 'visibility', vis);
        if (map3d.getLayer('buildings-dry-part')) map3d.setLayoutProperty('buildings-dry-part', 'visibility', vis);
      }
    });

    document.addEventListener('keydown', (e) => {
      const modal = document.getElementById('viewer-3d-overlay');
      if (!modal || modal.hidden) return;
      if (e.key === 'Escape') close3DModal();
      if (e.key === ' ' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'SELECT') {
        e.preventDefault();
        setPlaying(!isPlaying);
      }
    });
  }

  global.Padang3DViewer = {
    init: wireUI,
    open: open3DModal,
    close: close3DModal
  };
})(window);
