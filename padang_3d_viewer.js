/**
 * Provinsi Sumatera Barat — Multi-Region 3D/4D Flood & Building Exposure Viewer
 * (MapLibre GL JS + Cloud-Native PMTiles + AWS Terrarium DEM)
 * -----------------------------------------------------------------------------
 * Supports dynamic switching across all 16 Kabupaten/Kota in Sumatera Barat:
 *   - Free 3D Topography: AWS Mapzen Terrarium DEM tiles (zero API keys)
 *   - Animated Flood Wave: 23 subgrid SFINCS RP100 WebP frames (0h -> 48h)
 *   - TUM GlobalBuildingAtlas LoD1 3D buildings via per-region PMTiles
 *   - Two-tone vertical 3D building extrusion: rising flood waterline on walls
 *   - Click any 3D building to inspect height, flood ratio, & 48h hydrograph
 */
(function (global) {
  'use strict';

  let map3d = null;
  let manifest = null;
  let activeSlug = null;
  let protocolRegistered = false;
  let currentFrameIdx = 0;
  let isPlaying = false;
  let playTimer = null;
  let playIntervalMs = 700;
  let colorMode = 'bnpb'; // 'bnpb' | 'waterline'
  let floodOpacity = 0.70;
  let terrainExag = 1.0;
  let activeBasemap3d = 'google-sat';
  let buildingsVisible = true;
  let activePopup = null;

  const manifestCache = new Map();
  const preloadedRegions = new Set();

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

  function getRegionIndexMap() {
    const m = new Map();
    if (typeof REGIONS_3D_INDEX !== 'undefined' && REGIONS_3D_INDEX?.regions) {
      REGIONS_3D_INDEX.regions.forEach(r => m.set(r.slug, r));
    }
    return m;
  }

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
        ['>=', dM, hM], '#a855f7',
        ['>', dM, 1.50], '#0284c7',
        ['>=', dM, 0.76], '#0ea5e9',
        '#38bdf8'
      ];
    }
    return [
      'case',
      ['>=', dM, hM], '#a855f7',
      ['>', dM, 1.50], '#ef4444',
      ['>=', dM, 0.76], '#facc15',
      '#22c55e'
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

    const slider = document.getElementById('v3d-time-slider');
    if (slider) {
      slider.max = String(manifest.frames.length - 1);
      slider.value = String(currentFrameIdx);
    }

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

    const imgSrc = map3d.getSource('region-flood-wave');
    if (imgSrc && typeof imgSrc.updateImage === 'function') {
      imgSrc.updateImage({
        url: resolveUrl(frame.path),
        coordinates: manifest.frame_coordinates
      });
    }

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

  function preloadRegionFrames(mf) {
    if (!mf || preloadedRegions.has(mf.slug)) return;
    preloadedRegions.add(mf.slug);
    mf.frames.forEach(fr => {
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
      preloadRegionFrames(manifest);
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

  function mountRegionLayers(mf) {
    if (!map3d) return;
    if (activePopup) {
      activePopup.remove();
      activePopup = null;
    }

    // Remove previous region layers & sources cleanly
    for (const lid of ['buildings-dry-part', 'buildings-flooded-part', 'region-flood-layer']) {
      if (map3d.getLayer(lid)) map3d.removeLayer(lid);
    }
    for (const sid of ['region-buildings', 'region-flood-wave']) {
      if (map3d.getSource(sid)) map3d.removeSource(sid);
    }

    const startIdx = mf.peak_frame_index ?? 10;
    const startFrame = mf.frames[startIdx] || mf.frames[0];
    const pmtilesAbsUrl = resolveUrl(mf.pmtiles_path);
    const vis = buildingsVisible ? 'visible' : 'none';

    map3d.addSource('region-flood-wave', {
      type: 'image',
      url: resolveUrl(startFrame.path),
      coordinates: mf.frame_coordinates
    });

    map3d.addSource('region-buildings', {
      type: 'vector',
      url: `pmtiles://${pmtilesAbsUrl}`,
      attribution: '3D Buildings &copy; TUM GlobalBuildingAtlas (LoD1)'
    });

    map3d.addLayer({
      id: 'region-flood-layer',
      type: 'raster',
      source: 'region-flood-wave',
      paint: {
        'raster-opacity': floodOpacity,
        'raster-fade-duration': 0
      }
    });

    map3d.addLayer({
      id: 'buildings-flooded-part',
      type: 'fill-extrusion',
      source: 'region-buildings',
      'source-layer': mf.source_layer || 'buildings',
      minzoom: 12.5,
      layout: { visibility: vis },
      filter: ['>=', ['coalesce', ['get', startFrame.field], 0], 15],
      paint: {
        'fill-extrusion-base': 0,
        'fill-extrusion-height': ['min', buildingHeightExpr(), depthMetersExpr(startFrame.field)],
        'fill-extrusion-color': floodedWallColorExpr(startFrame.field),
        'fill-extrusion-opacity': 0.96,
        'fill-extrusion-vertical-gradient': true
      }
    });

    map3d.addLayer({
      id: 'buildings-dry-part',
      type: 'fill-extrusion',
      source: 'region-buildings',
      'source-layer': mf.source_layer || 'buildings',
      minzoom: 12.5,
      layout: { visibility: vis },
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
    });

    applyFrame(startIdx);
    preloadRegionFrames(mf);
  }

  async function fetchRegionManifest(slug) {
    if (manifestCache.has(slug)) return manifestCache.get(slug);
    const idxMap = getRegionIndexMap();
    const entry = idxMap.get(slug);
    const relPath = entry ? entry.manifest_path : `3d_regions/${slug}/manifest.json`;
    const resp = await fetch(resolveUrl(relPath));
    if (!resp.ok) {
      throw new Error(`Manifest 3D untuk ${slug} tidak ditemukan (HTTP ${resp.status}).`);
    }
    const mf = await resp.json();
    manifestCache.set(slug, mf);
    return mf;
  }

  function bindBuildingClickHandlers() {
    const handleBuildingClick = (e) => {
      const feat = e.features && e.features[0];
      if (!feat || !manifest) return;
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

  async function loadRegionInto3D(slug) {
    if (typeof maplibregl === 'undefined' || typeof pmtiles === 'undefined') {
      alert('Library MapLibre GL JS / PMTiles belum termuat. Pastikan koneksi internet aktif.');
      return;
    }

    const fileWarn = document.getElementById('v3d-file-warn');
    if (fileWarn) fileWarn.hidden = window.location.protocol !== 'file:';

    setPlaying(false);
    let mf;
    try {
      mf = await fetchRegionManifest(slug);
    } catch (err) {
      console.error('[3D Viewer]', err);
      alert(err.message);
      return;
    }

    manifest = mf;
    activeSlug = slug;

    const regionEl = document.getElementById('v3d-region-name');
    if (regionEl) regionEl.textContent = mf.region;

    if (!protocolRegistered) {
      const protocol = new pmtiles.Protocol();
      maplibregl.addProtocol('pmtiles', protocol.tile);
      protocolRegistered = true;
    }

    const cam = mf.default_camera || { center: [100.362, -0.956], zoom: 14.8, pitch: 60, bearing: 28 };

    if (!map3d) {
      map3d = new maplibregl.Map({
        container: 'map-3d',
        center: cam.center,
        zoom: cam.zoom,
        pitch: cam.pitch,
        bearing: cam.bearing,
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
            { id: 'basemap-layer', type: 'raster', source: 'basemap-3d' },
            {
              id: 'hillshade-layer',
              type: 'hillshade',
              source: 'terrain-dem',
              paint: {
                'hillshade-exaggeration': 0.35,
                'hillshade-shadow-color': '#020617',
                'hillshade-highlight-color': '#f8fafc'
              }
            }
          ]
        }
      });

      map3d.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
      map3d.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');
      bindBuildingClickHandlers();

      map3d.on('load', () => {
        mountRegionLayers(manifest);
      });
    } else {
      map3d.resize();
      if (map3d.isStyleLoaded()) {
        mountRegionLayers(mf);
      } else {
        map3d.once('load', () => mountRegionLayers(mf));
      }
      map3d.flyTo({
        center: cam.center,
        zoom: cam.zoom,
        pitch: cam.pitch,
        bearing: cam.bearing,
        duration: 1400
      });
    }
  }

  function populateHeader3dDropdown() {
    const sel = document.getElementById('header-3d-select');
    if (!sel) return;
    sel.innerHTML = '<option value="">Tampilan 3D</option>';

    const availMap = getRegionIndexMap();
    const kabList = (typeof FLOOD_LAYERS_MANIFEST !== 'undefined' && FLOOD_LAYERS_MANIFEST?.kab_kota_list)
      ? FLOOD_LAYERS_MANIFEST.kab_kota_list
      : Array.from(availMap.values()).map(r => ({ slug: r.slug, name: r.name }));

    const sorted = [...kabList].sort((a, b) => {
      const avA = availMap.has(a.slug) ? 0 : 1;
      const avB = availMap.has(b.slug) ? 0 : 1;
      if (avA !== avB) return avA - avB;
      return a.name.localeCompare(b.name, 'id');
    });

    sorted.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.slug;
      if (availMap.has(item.slug)) {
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
    requestAnimationFrame(() => loadRegionInto3D(regionSlug));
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
      const availMap = getRegionIndexMap();
      if (availMap.has(slug)) {
        const label = availMap.get(slug)?.name || e.target.selectedOptions[0]?.textContent || slug;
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
      if (map3d && map3d.getLayer('region-flood-layer')) {
        map3d.setPaintProperty('region-flood-layer', 'raster-opacity', floodOpacity);
      }
    });

    document.getElementById('v3d-toggle-buildings')?.addEventListener('change', (e) => {
      buildingsVisible = e.target.checked;
      const vis = buildingsVisible ? 'visible' : 'none';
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
    close: close3DModal,
    getActiveSlug: () => activeSlug
  };
})(window);
