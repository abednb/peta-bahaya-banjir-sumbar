/**
 * Sumbar Flood Hazard WebGIS — Client-Side GIS Tools Engine
 * ---------------------------------------------------------
 * 100% browser-based GIS workbench (zero backend required), inspired by
 * portal-banjir-indonesia and built for Cloud-Native Geospatial workflows:
 *   - Upload custom layers: Shapefile (.zip), GeoJSON, KML, KMZ, CSV, GeoTIFF
 *   - Click-to-Identify: DD/DMS coords, Admin region, Flood Hazard values, Vector attrs
 *   - Interactive Geodesic Measure: Distance (m/km) & Area (m²/ha/km²)
 *   - Clip (Vector & Raster): by drawn polygon, admin boundary, or polygon layer
 *     + Perka BNPB Zonal Hazard Area Summary (ha & %) + QGIS-ready GeoTIFF export
 *   - Polygon Overlay: Intersection, Union, Difference (Turf.js with bbox pre-filter)
 *   - Calculate Geometry: geodesic area, length, or lon/lat + Attribute Table
 *   - Attribute Query: filter, highlight, zoom, save as new layer
 *   - Multi-Format Export: GeoJSON, CSV (+WKT), KML, KMZ, Shapefile (.zip), GeoTIFF
 */
(function (global) {
  'use strict';

  const ORIGIN_SHIFT = 20037508.342789244;
  const EARTH_R = 6378137.0;
  const MAX_MERC_LAT = 85.05112878;

  const CUSTOM_PALETTE = [
    '#f43f5e', '#a855f7', '#06b6d4', '#f59e0b',
    '#10b981', '#ec4899', '#6366f1', '#84cc16'
  ];

  // Exact palettes matching webgis/build_webgis.py for deterministic PNG decoding
  function buildGradientLut(stops) {
    const lut = new Array(256);
    lut[0] = [0, 0, 0];
    for (let i = 1; i < 256; i++) {
      const t = (i - 1) / 254;
      let s0 = stops[0];
      let s1 = stops[stops.length - 1];
      for (let k = 0; k < stops.length - 1; k++) {
        if (t >= stops[k][0] && t <= stops[k + 1][0]) {
          s0 = stops[k];
          s1 = stops[k + 1];
          break;
        }
      }
      const span = s1[0] - s0[0] || 1;
      const frac = Math.max(0, Math.min(1, (t - s0[0]) / span));
      lut[i] = [
        Math.round(s0[1][0] + (s1[1][0] - s0[1][0]) * frac),
        Math.round(s0[1][1] + (s1[1][1] - s0[1][1]) * frac),
        Math.round(s0[1][2] + (s1[1][2] - s0[1][2]) * frac)
      ];
    }
    return lut;
  }

  const DEPTH_LUT = buildGradientLut([
    [0.00, [186, 230, 253]],
    [0.20, [56, 189, 248]],
    [0.45, [2, 132, 199]],
    [0.75, [29, 78, 216]],
    [1.00, [30, 27, 75]]
  ]);

  const INDEX_LUT = buildGradientLut([
    [0.00, [52, 168, 83]],
    [0.50, [251, 188, 5]],
    [1.00, [234, 67, 53]]
  ]);

  const CLASS_COLORS = [
    { cls: 1, label: 'Rendah (< 0,76 m)', rgb: [52, 168, 83], hex: '#34a853' },
    { cls: 2, label: 'Sedang (0,76 - 1,50 m)', rgb: [251, 188, 5], hex: '#fbbc05' },
    { cls: 3, label: 'Tinggi (> 1,50 m)', rgb: [234, 67, 53], hex: '#ea4335' }
  ];

  const GEO_KEY_DIR_3857 = [
    1, 1, 0, 3,
    1024, 0, 1, 1,    // ModelTypeProjected
    1025, 0, 1, 1,    // RasterPixelIsArea
    3072, 0, 1, 3857  // EPSG:3857
  ];

  const GEO_KEY_DIR_4326 = [
    1, 1, 0, 3,
    1024, 0, 1, 2,    // ModelTypeGeographic
    1025, 0, 1, 1,    // RasterPixelIsArea
    2048, 0, 1, 4326  // EPSG:4326
  ];

  // --- Shared Application Context (wired on init) ---
  let ctx = null;
  let map = null;
  let colorCounter = 0;
  let layerSeq = 1;

  // Custom & result layers registry: id -> LayerRecord
  const customLayers = new Map();
  // Cached decoded HTMLImageElements for PNG raster overlays: path -> Promise<HTMLImageElement>
  const imageCache = new Map();

  // Active interactive map modes
  let activeTab = 'upload';
  let identifyActive = false;
  let identifyMarker = null;

  // Drawing / Measuring state
  let drawMode = null; // null | 'measure-line' | 'measure-area' | 'clip-poly'
  let drawPoints = [];
  let drawLayerGroup = null;
  let drawTempLine = null;
  let drawTempPoly = null;
  let drawTempTip = null;
  let measureLayerGroup = null;
  let clipDrawnFeature = null;
  let clipPreviewLayerGroup = null;
  let highlightLayer = null;

  // Latest query result & attribute table context
  let lastQueryFc = null;
  let lastQueryLabel = '';
  let currentAttrFc = null;
  let currentAttrTitle = '';
  let lastRasterClipExport = null; // { tifBlob, pngDataUrl, statsCsv, baseName }

  // =========================================================================
  // Utility Helpers
  // =========================================================================
  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeFilename(name) {
    return String(name || 'ekspor_sumbar').replace(/[^\w\-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 64) || 'ekspor_sumbar';
  }

  function lonLatTo3857(lon, lat) {
    const x = (lon * ORIGIN_SHIFT) / 180;
    const clamped = Math.max(-MAX_MERC_LAT, Math.min(MAX_MERC_LAT, lat));
    const y = Math.log(Math.tan(((90 + clamped) * Math.PI) / 360)) * EARTH_R;
    return [x, y];
  }

  function merc3857ToLonLat(x, y) {
    const lon = (x / ORIGIN_SHIFT) * 180;
    const lat = (Math.atan(Math.exp(y / EARTH_R)) * 2 - Math.PI / 2) * (180 / Math.PI);
    return [lon, lat];
  }

  function ddToDms(dd, isLat) {
    const abs = Math.abs(dd);
    const deg = Math.floor(abs);
    const minFull = (abs - deg) * 60;
    const min = Math.floor(minFull);
    const sec = ((minFull - min) * 60).toFixed(1);
    const dir = isLat ? (dd >= 0 ? 'N' : 'S') : (dd >= 0 ? 'E' : 'W');
    return `${deg}\u00b0${min}'${sec}"${dir}`;
  }

  function formatLen(meters) {
    if (!Number.isFinite(meters)) return '-';
    return meters >= 1000 ? `${(meters / 1000).toFixed(2)} km` : `${meters.toFixed(1)} m`;
  }

  function formatArea(sqMeters) {
    if (!Number.isFinite(sqMeters)) return '-';
    if (sqMeters >= 1e6) return `${(sqMeters / 1e6).toFixed(3)} km\u00b2 (${(sqMeters / 1e4).toFixed(2)} ha)`;
    if (sqMeters >= 1e4) return `${(sqMeters / 1e4).toFixed(3)} ha (${Math.round(sqMeters).toLocaleString('id-ID')} m\u00b2)`;
    return `${sqMeters.toFixed(1)} m\u00b2`;
  }

  function formatHa(ha) {
    if (!Number.isFinite(ha)) return '0,00';
    return ha >= 100 ? ha.toFixed(1) : ha.toFixed(2);
  }

  function downloadBlob(data, filename, mime) {
    const blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function nextColor() {
    const c = CUSTOM_PALETTE[colorCounter % CUSTOM_PALETTE.length];
    colorCounter++;
    return c;
  }

  function cloneFeatureCollection(fc) {
    return JSON.parse(JSON.stringify(fc));
  }

  function inferGeomType(features) {
    for (const f of features || []) {
      const t = f?.geometry?.type || '';
      if (t.includes('Polygon')) return 'polygon';
      if (t.includes('Line')) return 'line';
      if (t.includes('Point')) return 'point';
    }
    return 'polygon';
  }

  function looksProjectedGeoJSON(fc) {
    try {
      const feats = fc.features || [fc];
      for (const f of feats) {
        let c = f?.geometry?.coordinates;
        if (!c) continue;
        while (Array.isArray(c[0])) c = c[0];
        if (Math.abs(c[0]) > 180 || Math.abs(c[1]) > 90) return true;
      }
    } catch (_) { /* ignore */ }
    return false;
  }

  function bboxOverlap(b1, b2) {
    return !(b1[2] < b2[0] || b1[0] > b2[2] || b1[3] < b2[1] || b1[1] > b2[3]);
  }

  function safeFeatureBbox(feat) {
    try {
      return global.turf.bbox(feat);
    } catch (_) {
      return null;
    }
  }

  // =========================================================================
  // Accessible Toast Notifications (Modern Web Guidance Popover + Live Region)
  // =========================================================================
  function showToast(message, type = 'info', durationMs = 4200) {
    const stack = document.getElementById('gis-toast-stack');
    const live = document.getElementById('gis-live-region');
    if (live) {
      live.textContent = '';
      setTimeout(() => { live.textContent = message; }, 20);
    }
    if (typeof document.ariaNotify === 'function') {
      try { document.ariaNotify(message); } catch (_) { /* ignore */ }
    }
    if (!stack) return;

    const iconMap = {
      ok: 'fa-circle-check',
      warn: 'fa-triangle-exclamation',
      err: 'fa-circle-xmark',
      info: 'fa-circle-info'
    };

    const toastEl = document.createElement('div');
    toastEl.className = `gis-toast is-${type}`;
    toastEl.innerHTML = `
      <i class="fa-solid ${iconMap[type] || iconMap.info}" aria-hidden="true"></i>
      <span class="gis-toast-msg">${esc(message)}</span>
      <button type="button" class="gis-toast-close" aria-label="Tutup notifikasi">&times;</button>
    `;

    const dismiss = () => {
      if (!toastEl.isConnected) return;
      toastEl.remove();
      if (stack.children.length === 0 && typeof stack.hidePopover === 'function') {
        try { if (stack.matches(':popover-open')) stack.hidePopover(); } catch (_) { /* ignore */ }
      }
    };

    toastEl.querySelector('.gis-toast-close').addEventListener('click', dismiss);
    stack.appendChild(toastEl);

    if (Object.hasOwn(HTMLElement.prototype, 'popover') && typeof stack.showPopover === 'function') {
      try {
        if (!stack.matches(':popover-open')) stack.showPopover();
      } catch (_) { /* ignore */ }
    }

    if (durationMs > 0) {
      let timer = setTimeout(() => {
        if (!toastEl.contains(document.activeElement)) dismiss();
      }, durationMs);
      toastEl.addEventListener('focusin', () => clearTimeout(timer));
      toastEl.addEventListener('focusout', () => {
        timer = setTimeout(dismiss, 2200);
      });
    }
  }

  function setBusy(busy, statusText = '') {
    const bar = document.getElementById('gis-busy-bar');
    const label = document.getElementById('gis-busy-text');
    if (!bar) return;
    bar.hidden = !busy;
    if (label && statusText) label.textContent = statusText;
  }

  // =========================================================================
  // Unified Layer Catalog (Built-in + Custom Uploaded + Analysis Results)
  // =========================================================================
  function getBuiltInVectorRecords() {
    const recs = [];
    if (typeof SURVEY_GEOJSON !== 'undefined' && SURVEY_GEOJSON && SURVEY_GEOJSON.features) {
      recs.push({
        id: 'builtin:survey',
        title: `Titik Survei Banjir (${SURVEY_GEOJSON.features.length})`,
        shortTitle: 'Titik_Survei_Banjir',
        kind: 'builtin',
        isVector: true,
        geomType: 'point',
        getGeoJSON: () => ({
          type: 'FeatureCollection',
          features: SURVEY_GEOJSON.features.map(f => {
            const p = { ...f.properties };
            delete p.photos; // keep tabular/export fields clean
            return { type: 'Feature', geometry: f.geometry, properties: p };
          })
        })
      });
    }
    if (typeof ADMIN_KABUPATEN_GEOJSON !== 'undefined' && ADMIN_KABUPATEN_GEOJSON) {
      recs.push({
        id: 'builtin:kab',
        title: `Batas Kabupaten/Kota (${ADMIN_KABUPATEN_GEOJSON.features.length})`,
        shortTitle: 'Batas_Kabupaten_Sumbar',
        kind: 'builtin',
        isVector: true,
        geomType: 'polygon',
        getGeoJSON: () => ADMIN_KABUPATEN_GEOJSON
      });
    }
    if (typeof ADMIN_KECAMATAN_GEOJSON !== 'undefined' && ADMIN_KECAMATAN_GEOJSON) {
      recs.push({
        id: 'builtin:kec',
        title: `Batas Kecamatan (${ADMIN_KECAMATAN_GEOJSON.features.length})`,
        shortTitle: 'Batas_Kecamatan_Sumbar',
        kind: 'builtin',
        isVector: true,
        geomType: 'polygon',
        getGeoJSON: () => ADMIN_KECAMATAN_GEOJSON
      });
    }
    if (typeof ADMIN_DESAKEL_GEOJSON !== 'undefined' && ADMIN_DESAKEL_GEOJSON) {
      recs.push({
        id: 'builtin:desa',
        title: `Batas Desa/Kelurahan (${ADMIN_DESAKEL_GEOJSON.features.length})`,
        shortTitle: 'Batas_Desa_Kelurahan_Sumbar',
        kind: 'builtin',
        isVector: true,
        geomType: 'polygon',
        getGeoJSON: () => ADMIN_DESAKEL_GEOJSON
      });
    }
    return recs;
  }

  function getBuiltInRasterRecords() {
    if (typeof FLOOD_LAYERS_MANIFEST === 'undefined' || !FLOOD_LAYERS_MANIFEST) return [];
    const rp = (ctx && ctx.getActiveFloodRp) ? ctx.getActiveFloodRp() : 'rp100';
    const rpUpper = rp.toUpperCase();
    return [
      {
        id: 'flood:classes',
        title: `Kelas Bahaya Banjir (${rpUpper})`,
        shortTitle: `Kelas_Bahaya_Banjir_${rpUpper}`,
        kind: 'flood-raster',
        isRaster: true,
        layerKey: 'classes',
        rp
      },
      {
        id: 'flood:index',
        title: `Indeks Bahaya Banjir (${rpUpper})`,
        shortTitle: `Indeks_Bahaya_Banjir_${rpUpper}`,
        kind: 'flood-raster',
        isRaster: true,
        layerKey: 'index',
        rp
      },
      {
        id: 'flood:depth',
        title: `Potensi Genangan Banjir (${rpUpper})`,
        shortTitle: `Potensi_Genangan_Banjir_${rpUpper}`,
        kind: 'flood-raster',
        isRaster: true,
        layerKey: 'depth',
        rp
      }
    ];
  }

  function getAllVectorRecords(geomFilter = null) {
    const custom = Array.from(customLayers.values()).filter(r => r.isVector);
    const all = [...custom, ...getBuiltInVectorRecords()];
    return geomFilter ? all.filter(r => r.geomType === geomFilter) : all;
  }

  function getAllRasterRecords() {
    const custom = Array.from(customLayers.values()).filter(r => r.isRaster);
    return [...getBuiltInRasterRecords(), ...custom];
  }

  function getRecordById(id) {
    if (!id) return null;
    if (customLayers.has(id)) return customLayers.get(id);
    return [...getBuiltInVectorRecords(), ...getBuiltInRasterRecords()].find(r => r.id === id) || null;
  }

  function getRecordGeoJSON(rec) {
    if (!rec || !rec.isVector) return null;
    return typeof rec.getGeoJSON === 'function' ? rec.getGeoJSON() : rec.geojson;
  }

  // =========================================================================
  // Custom Layer Management (Leaflet rendering + UI list + dropdown sync)
  // =========================================================================
  function createLeafletVectorLayer(geojson, color, geomType) {
    return L.geoJSON(geojson, {
      pane: 'customVectorPane',
      style: () => ({
        color,
        weight: geomType === 'line' ? 2.6 : 2,
        opacity: 0.95,
        fillColor: color,
        fillOpacity: geomType === 'polygon' ? 0.24 : 0.7
      }),
      pointToLayer: (feat, latlng) => L.circleMarker(latlng, {
        pane: 'customVectorPane',
        radius: 6,
        color: '#ffffff',
        weight: 1.5,
        fillColor: color,
        fillOpacity: 0.92
      }),
      onEachFeature: (feat, layer) => {
        const props = feat.properties || {};
        const entries = Object.entries(props).filter(([k, v]) => v !== null && v !== undefined && typeof v !== 'object').slice(0, 8);
        if (entries.length) {
          const rows = entries.map(([k, v]) => `<tr><td style="color:#94a3b8;padding:2px 6px 2px 0;font-weight:600;">${esc(k)}</td><td style="color:#f8fafc;padding:2px 0;">${esc(String(v).slice(0, 80))}</td></tr>`).join('');
          layer.bindPopup(`<div style="padding:10px 12px;font-size:11px;"><table style="border-collapse:collapse;">${rows}</table></div>`, { maxWidth: 300 });
        }
      }
    });
  }

  function addCustomVectorLayer(title, geojson, opts = {}) {
    const feats = (geojson && geojson.features) ? geojson.features.filter(f => f && f.geometry) : [];
    if (!feats.length) {
      showToast('Layer tidak memiliki fitur geometri valid.', 'warn');
      return null;
    }
    const cleanFc = { type: 'FeatureCollection', features: feats };
    const geomType = opts.geomType || inferGeomType(feats);
    const color = opts.color || nextColor();
    const leafletLayer = createLeafletVectorLayer(cleanFc, color, geomType).addTo(map);
    const id = `custom:vec:${layerSeq++}`;
    const rec = {
      id,
      title,
      shortTitle: sanitizeFilename(title),
      kind: opts.kind || 'upload',
      isVector: true,
      isRaster: false,
      geomType,
      color,
      opacity: 1,
      visible: true,
      geojson: cleanFc,
      leafletLayer
    };
    customLayers.set(id, rec);
    refreshAllLayerUI();

    if (opts.zoom !== false) {
      try {
        const b = leafletLayer.getBounds();
        if (b && b.isValid()) map.fitBounds(b, { padding: [45, 45], maxZoom: 15 });
      } catch (_) { /* ignore */ }
    }
    return rec;
  }

  function addCustomRasterLayer(title, opts) {
    // opts: { previewUrl, bounds [[s,w],[n,e]], fileBlob, tifBlob, statsCsv, width, height, kind, pixelated }
    const overlay = L.imageOverlay(opts.previewUrl, opts.bounds, {
      opacity: opts.opacity ?? 0.82,
      pane: 'customRasterPane',
      interactive: false,
      className: opts.pixelated ? 'flood-overlay-classes' : ''
    }).addTo(map);

    const id = `custom:ras:${layerSeq++}`;
    const rec = {
      id,
      title,
      shortTitle: sanitizeFilename(title),
      kind: opts.kind || 'upload',
      isVector: false,
      isRaster: true,
      color: '#38bdf8',
      opacity: opts.opacity ?? 0.82,
      visible: true,
      bounds: opts.bounds,
      previewUrl: opts.previewUrl,
      fileBlob: opts.fileBlob || opts.tifBlob || null,
      statsCsv: opts.statsCsv || null,
      width: opts.width || 0,
      height: opts.height || 0,
      leafletLayer: overlay
    };
    customLayers.set(id, rec);
    refreshAllLayerUI();

    if (opts.zoom !== false && opts.bounds) {
      try {
        map.fitBounds(opts.bounds, { padding: [45, 45], maxZoom: 15 });
      } catch (_) { /* ignore */ }
    }
    return rec;
  }

  function removeCustomLayer(id) {
    const rec = customLayers.get(id);
    if (!rec) return;
    if (rec.leafletLayer && map.hasLayer(rec.leafletLayer)) {
      map.removeLayer(rec.leafletLayer);
    }
    if (rec.previewUrl && rec.previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(rec.previewUrl);
    }
    customLayers.delete(id);
    refreshAllLayerUI();
    showToast(`Layer "${rec.title}" dihapus.`, 'info', 2600);
  }

  function setCustomLayerOpacity(rec, op) {
    rec.opacity = op;
    if (!rec.leafletLayer) return;
    if (rec.isRaster && typeof rec.leafletLayer.setOpacity === 'function') {
      rec.leafletLayer.setOpacity(op);
    } else if (rec.isVector && typeof rec.leafletLayer.setStyle === 'function') {
      rec.leafletLayer.setStyle({
        opacity: op,
        fillOpacity: rec.geomType === 'polygon' ? op * 0.32 : op * 0.9
      });
    }
  }

  function refreshAllLayerUI() {
    renderCustomLayerList();
    populateToolDropdowns();
    updateCustomBadgeCount();
  }

  function updateCustomBadgeCount() {
    const badge = document.getElementById('gis-custom-count');
    if (badge) badge.textContent = String(customLayers.size);
  }

  function renderCustomLayerList() {
    const list = document.getElementById('gis-custom-layer-list');
    if (!list) return;
    if (customLayers.size === 0) {
      list.innerHTML = `<div class="gis-empty-hint">Belum ada layer kustom atau hasil analisis. Unggah file di atas atau jalankan alat Clip / Overlay.</div>`;
      return;
    }
    list.innerHTML = '';
    Array.from(customLayers.values()).reverse().forEach(rec => {
      const meta = rec.isVector
        ? `${rec.geojson.features.length} fitur &bull; ${rec.geomType}`
        : `Raster ${rec.width ? `${rec.width}\u00d7${rec.height} px` : 'GeoTIFF'}`;
      const badgeTag = rec.kind === 'result' ? '<span class="gis-mini-tag">Hasil</span>' : '';

      const row = document.createElement('div');
      row.className = 'gis-layer-item';
      row.innerHTML = `
        <div class="gis-layer-top">
          <label class="gis-layer-check">
            <input type="checkbox" ${rec.visible ? 'checked' : ''} data-act="toggle">
            <span class="gis-layer-swatch" style="background:${esc(rec.color)};"></span>
            <span class="gis-layer-name" title="${esc(rec.title)}">${esc(rec.title)}</span>
            ${badgeTag}
          </label>
          <div class="gis-layer-btns">
            <button type="button" class="gis-icon-btn" data-act="zoom" title="Zoom ke Layer" aria-label="Zoom ke layer"><i class="fa-solid fa-crosshairs"></i></button>
            ${rec.isVector
              ? `<button type="button" class="gis-icon-btn" data-act="table" title="Tabel Atribut" aria-label="Buka tabel atribut"><i class="fa-solid fa-table"></i></button>`
              : `<button type="button" class="gis-icon-btn" data-act="dl-tif" title="Download GeoTIFF" aria-label="Download GeoTIFF"><i class="fa-solid fa-download"></i></button>`
            }
            <button type="button" class="gis-icon-btn is-danger" data-act="remove" title="Hapus Layer" aria-label="Hapus layer"><i class="fa-solid fa-trash-can"></i></button>
          </div>
        </div>
        <div class="gis-layer-sub">
          <span>${meta}</span>
          <input type="range" min="10" max="100" step="5" value="${Math.round(rec.opacity * 100)}" class="gis-mini-slider" data-act="opacity" aria-label="Transparansi ${esc(rec.title)}">
        </div>
      `;

      row.querySelector('[data-act="toggle"]').addEventListener('change', (e) => {
        rec.visible = e.target.checked;
        if (rec.visible) map.addLayer(rec.leafletLayer);
        else map.removeLayer(rec.leafletLayer);
      });
      row.querySelector('[data-act="opacity"]').addEventListener('input', (e) => {
        setCustomLayerOpacity(rec, Number(e.target.value) / 100);
      });
      row.querySelector('[data-act="zoom"]').addEventListener('click', () => {
        if (rec.isRaster && rec.bounds) map.fitBounds(rec.bounds, { padding: [45, 45], maxZoom: 15 });
        else if (rec.isVector) {
          const b = rec.leafletLayer.getBounds();
          if (b && b.isValid()) map.fitBounds(b, { padding: [45, 45], maxZoom: 16 });
        }
      });
      const tableBtn = row.querySelector('[data-act="table"]');
      if (tableBtn) {
        tableBtn.addEventListener('click', () => openAttributeTable(rec.geojson, rec.title));
      }
      const dlBtn = row.querySelector('[data-act="dl-tif"]');
      if (dlBtn) {
        dlBtn.addEventListener('click', () => {
          if (rec.fileBlob) downloadBlob(rec.fileBlob, `${rec.shortTitle}.tif`, 'image/tiff');
          else showToast('File GeoTIFF sumber tidak tersedia.', 'warn');
        });
      }
      row.querySelector('[data-act="remove"]').addEventListener('click', () => removeCustomLayer(rec.id));
      list.appendChild(row);
    });
  }

  function fillSelect(selectEl, groups, placeholder) {
    if (!selectEl) return;
    const prev = selectEl.value;
    selectEl.innerHTML = '';
    if (placeholder) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = placeholder;
      selectEl.appendChild(opt);
    }
    for (const grp of groups) {
      if (!grp.items.length) continue;
      if (grp.label) {
        const og = document.createElement('optgroup');
        og.label = grp.label;
        grp.items.forEach(item => {
          const o = document.createElement('option');
          o.value = item.id;
          o.textContent = item.title;
          og.appendChild(o);
        });
        selectEl.appendChild(og);
      } else {
        grp.items.forEach(item => {
          const o = document.createElement('option');
          o.value = item.id;
          o.textContent = item.title;
          selectEl.appendChild(o);
        });
      }
    }
    if (prev && Array.from(selectEl.options).some(o => o.value === prev)) {
      selectEl.value = prev;
    }
  }

  function populateToolDropdowns() {
    const allVec = getAllVectorRecords();
    const polyVec = getAllVectorRecords('polygon');
    const allRas = getAllRasterRecords();

    // Clip input (rasters + vectors)
    fillSelect(document.getElementById('gis-clip-input'), [
      { label: 'Raster Bahaya Banjir & Upload GeoTIFF', items: allRas },
      { label: 'Layer Vektor (Survei, Batas, Upload, Hasil)', items: allVec }
    ], '-- Pilih layer yang akan dipotong --');

    // Clip mask (custom/uploaded polygons + built-in admin polygons)
    fillSelect(document.getElementById('gis-clip-mask-layer'), [
      { label: 'Layer Poligon', items: polyVec }
    ], '-- Pilih layer poligon pemotong --');

    // Overlay A & B
    fillSelect(document.getElementById('gis-overlay-a'), [{ label: 'Layer Poligon', items: polyVec }], '-- Pilih Layer A --');
    fillSelect(document.getElementById('gis-overlay-b'), [{ label: 'Layer Poligon', items: polyVec }], '-- Pilih Layer B --');

    // Geometry
    fillSelect(document.getElementById('gis-geom-layer'), [{ label: 'Layer Vektor', items: allVec }], '-- Pilih Layer Vektor --');

    // Query
    fillSelect(document.getElementById('gis-query-layer'), [{ label: 'Layer Vektor', items: allVec }], '-- Pilih Layer Vektor --');

    // Export (vectors + clipped/uploaded rasters)
    const exportableRasters = Array.from(customLayers.values()).filter(r => r.isRaster);
    fillSelect(document.getElementById('gis-export-layer'), [
      { label: 'Layer Vektor', items: allVec },
      { label: 'Layer Raster (Upload / Hasil Clip)', items: exportableRasters }
    ], '-- Pilih layer untuk diekspor --');
    updateExportFormatOptions();
  }

  // =========================================================================
  // 1. FILE UPLOAD PARSERS (SHP.zip, GeoJSON, KML, KMZ, CSV, GeoTIFF)
  // =========================================================================
  function parseKmlCoords(coordText) {
    return coordText.trim().split(/\s+/).map(tok => {
      const parts = tok.split(',').map(Number);
      return [parts[0], parts[1]];
    }).filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]));
  }

  function parseKmlGeomNode(node) {
    if (!node) return null;
    const tag = node.localName;
    if (tag === 'Point') {
      const c = parseKmlCoords(node.getElementsByTagNameNS('*', 'coordinates')[0]?.textContent || '');
      return c.length ? { type: 'Point', coordinates: c[0] } : null;
    }
    if (tag === 'LineString') {
      const c = parseKmlCoords(node.getElementsByTagNameNS('*', 'coordinates')[0]?.textContent || '');
      return c.length >= 2 ? { type: 'LineString', coordinates: c } : null;
    }
    if (tag === 'Polygon') {
      const rings = [];
      const outer = node.getElementsByTagNameNS('*', 'outerBoundaryIs')[0];
      if (outer) {
        const oc = parseKmlCoords(outer.getElementsByTagNameNS('*', 'coordinates')[0]?.textContent || '');
        if (oc.length >= 3) {
          if (oc[0][0] !== oc[oc.length - 1][0] || oc[0][1] !== oc[oc.length - 1][1]) oc.push(oc[0]);
          rings.push(oc);
        }
      }
      const inners = node.getElementsByTagNameNS('*', 'innerBoundaryIs');
      for (let i = 0; i < inners.length; i++) {
        const ic = parseKmlCoords(inners[i].getElementsByTagNameNS('*', 'coordinates')[0]?.textContent || '');
        if (ic.length >= 3) {
          if (ic[0][0] !== ic[ic.length - 1][0] || ic[0][1] !== ic[ic.length - 1][1]) ic.push(ic[0]);
          rings.push(ic);
        }
      }
      return rings.length ? { type: 'Polygon', coordinates: rings } : null;
    }
    if (tag === 'MultiGeometry') {
      const geoms = [];
      for (const child of Array.from(node.children)) {
        const g = parseKmlGeomNode(child);
        if (g) geoms.push(g);
      }
      if (!geoms.length) return null;
      if (geoms.every(g => g.type === 'Polygon')) return { type: 'MultiPolygon', coordinates: geoms.map(g => g.coordinates) };
      if (geoms.every(g => g.type === 'LineString')) return { type: 'MultiLineString', coordinates: geoms.map(g => g.coordinates) };
      if (geoms.every(g => g.type === 'Point')) return { type: 'MultiPoint', coordinates: geoms.map(g => g.coordinates) };
      return geoms[0];
    }
    return null;
  }

  function parseKmlToGeoJSON(kmlText) {
    const doc = new DOMParser().parseFromString(kmlText, 'application/xml');
    const placemarks = doc.getElementsByTagNameNS('*', 'Placemark');
    const features = [];
    for (let i = 0; i < placemarks.length; i++) {
      const pm = placemarks[i];
      const props = {};
      const nameEl = pm.getElementsByTagNameNS('*', 'name')[0];
      if (nameEl && nameEl.textContent.trim()) props.name = nameEl.textContent.trim();
      const descEl = pm.getElementsByTagNameNS('*', 'description')[0];
      if (descEl && descEl.textContent.trim()) props.description = descEl.textContent.trim().replace(/<[^>]+>/g, ' ').trim();

      const simpleData = pm.getElementsByTagNameNS('*', 'SimpleData');
      for (let j = 0; j < simpleData.length; j++) {
        const k = simpleData[j].getAttribute('name');
        if (k) props[k] = simpleData[j].textContent.trim();
      }
      const dataEls = pm.getElementsByTagNameNS('*', 'Data');
      for (let j = 0; j < dataEls.length; j++) {
        const k = dataEls[j].getAttribute('name');
        const vEl = dataEls[j].getElementsByTagNameNS('*', 'value')[0];
        if (k && vEl) props[k] = vEl.textContent.trim();
      }

      let geom = null;
      for (const tag of ['MultiGeometry', 'Polygon', 'LineString', 'Point']) {
        const node = pm.getElementsByTagNameNS('*', tag)[0];
        if (node) { geom = parseKmlGeomNode(node); break; }
      }
      if (geom) features.push({ type: 'Feature', geometry: geom, properties: props });
    }
    if (!features.length) throw new Error('Tidak ditemukan fitur Placemark valid dalam KML.');
    return { type: 'FeatureCollection', features };
  }

  function parseSimpleWkt(wktStr) {
    const s = String(wktStr || '').trim();
    const mPt = s.match(/^POINT\s*\(\s*([-\d.]+)\s+([-\d.]+)\s*\)$/i);
    if (mPt) return { type: 'Point', coordinates: [Number(mPt[1]), Number(mPt[2])] };
    const mLine = s.match(/^LINESTRING\s*\((.+)\)$/i);
    if (mLine) {
      const coords = mLine[1].split(',').map(p => p.trim().split(/\s+/).map(Number));
      return { type: 'LineString', coordinates: coords };
    }
    const mPoly = s.match(/^POLYGON\s*\(\((.+)\)\)$/i);
    if (mPoly) {
      const coords = mPoly[1].split(',').map(p => p.trim().split(/\s+/).map(Number));
      return { type: 'Polygon', coordinates: [coords] };
    }
    return null;
  }

  function parseCsvToGeoJSON(csvText) {
    if (!global.Papa) throw new Error('Library PapaParse belum termuat.');
    const parsed = global.Papa.parse(csvText.trim(), { header: true, dynamicTyping: true, skipEmptyLines: true });
    const rows = parsed.data || [];
    if (!rows.length) throw new Error('File CSV kosong.');
    const keys = Object.keys(rows[0]);
    const wktKey = keys.find(k => /^wkt$/i.test(k));
    const lonKey = keys.find(k => /^(lon|lng|long|longitude|x|bujur)$/i.test(k));
    const latKey = keys.find(k => /^(lat|latitude|y|lintang)$/i.test(k));

    if (!wktKey && (!lonKey || !latKey)) {
      throw new Error('CSV harus memiliki kolom koordinat (lon/lat, x/y, bujur/lintang) atau kolom wkt.');
    }

    const features = [];
    for (const row of rows) {
      let geom = null;
      if (wktKey && row[wktKey]) {
        geom = parseSimpleWkt(row[wktKey]);
      }
      if (!geom && lonKey && latKey) {
        const lon = Number(row[lonKey]);
        const lat = Number(row[latKey]);
        if (Number.isFinite(lon) && Number.isFinite(lat)) {
          geom = { type: 'Point', coordinates: [lon, lat] };
        }
      }
      if (geom) {
        const props = { ...row };
        if (wktKey) delete props[wktKey];
        features.push({ type: 'Feature', geometry: geom, properties: props });
      }
    }
    if (!features.length) throw new Error('Tidak ada baris dengan koordinat valid di CSV.');
    return { type: 'FeatureCollection', features };
  }

  async function renderUploadedGeoTiff(file, baseName) {
    if (!global.GeoTIFF) throw new Error('Library GeoTIFF.js belum termuat.');
    const tiff = await global.GeoTIFF.fromBlob(file);
    const img = await tiff.getImage();
    const bbox = img.getBoundingBox(); // [minX, minY, maxX, maxY]
    const w = img.getWidth();
    const h = img.getHeight();
    const gk = img.geoKeys || {};
    const epsg = gk.ProjectedCSTypeGeoKey || gk.GeographicTypeGeoKey || (Math.abs(bbox[0]) > 180 ? 3857 : 4326);

    let bounds4326;
    if (epsg === 3857 || Math.abs(bbox[0]) > 180) {
      const sw = merc3857ToLonLat(bbox[0], bbox[1]);
      const ne = merc3857ToLonLat(bbox[2], bbox[3]);
      bounds4326 = [[sw[1], sw[0]], [ne[1], ne[0]]];
    } else if (epsg === 4326 || (Math.abs(bbox[0]) <= 180 && Math.abs(bbox[1]) <= 90)) {
      bounds4326 = [[bbox[1], bbox[0]], [bbox[3], bbox[2]]];
    } else {
      throw new Error(`Proyeksi GeoTIFF (EPSG:${epsg}) belum didukung langsung; reproject ke EPSG:4326 atau EPSG:3857.`);
    }

    const maxPreview = 1024;
    const scale = Math.min(1, maxPreview / Math.max(w, h));
    const pw = Math.max(1, Math.round(w * scale));
    const ph = Math.max(1, Math.round(h * scale));
    const rasters = await img.readRasters({ width: pw, height: ph });
    const band0 = rasters[0];
    const nodata = img.getGDALNoData();

    let vmin = Infinity, vmax = -Infinity;
    for (let i = 0; i < band0.length; i++) {
      const v = band0[i];
      if (!Number.isFinite(v) || (nodata !== null && v === nodata) || Math.abs(v) > 1e20) continue;
      if (v < vmin) vmin = v;
      if (v > vmax) vmax = v;
    }
    if (!Number.isFinite(vmin)) { vmin = 0; vmax = 1; }
    const span = (vmax - vmin) || 1;

    const canvas = document.createElement('canvas');
    canvas.width = pw;
    canvas.height = ph;
    const cctx = canvas.getContext('2d');
    const imgData = cctx.createImageData(pw, ph);
    const px = imgData.data;

    for (let i = 0; i < band0.length; i++) {
      const v = band0[i];
      const off = i * 4;
      if (!Number.isFinite(v) || (nodata !== null && v === nodata) || (nodata === null && v === 0) || Math.abs(v) > 1e20) {
        px[off + 3] = 0;
        continue;
      }
      const idx = Math.max(1, Math.min(255, Math.round(1 + ((v - vmin) / span) * 254)));
      const rgb = DEPTH_LUT[idx];
      px[off] = rgb[0];
      px[off + 1] = rgb[1];
      px[off + 2] = rgb[2];
      px[off + 3] = 225;
    }
    cctx.putImageData(imgData, 0, 0);
    const previewUrl = canvas.toDataURL('image/png');

    addCustomRasterLayer(baseName, {
      previewUrl,
      bounds: bounds4326,
      fileBlob: file,
      width: w,
      height: h,
      kind: 'upload'
    });
    showToast(`GeoTIFF "${baseName}" ditambahkan (${w}\u00d7${h} px).`, 'ok');
  }

  async function handleUploadedFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setBusy(true, 'Memuat file spasial...');
    try {
      for (const file of files) {
        const ext = file.name.slice(file.name.lastIndexOf('.') + 1).toLowerCase();
        const baseName = file.name.replace(/\.[^.]+$/, '');
        try {
          if (ext === 'geojson' || ext === 'json') {
            const raw = JSON.parse(await file.text());
            const fc = raw.type === 'FeatureCollection'
              ? raw
              : raw.type === 'Feature'
                ? { type: 'FeatureCollection', features: [raw] }
                : { type: 'FeatureCollection', features: [{ type: 'Feature', geometry: raw, properties: {} }] };
            if (looksProjectedGeoJSON(fc)) {
              showToast(`"${baseName}" tampak memakai koordinat terproyeksi (bukan WGS84 EPSG:4326).`, 'warn', 5500);
            }
            const rec = addCustomVectorLayer(baseName, fc, { kind: 'upload' });
            if (rec) showToast(`"${baseName}" dimuat (${rec.geojson.features.length} fitur).`, 'ok');
          } else if (ext === 'zip') {
            if (!global.shp) throw new Error('Library shpjs belum termuat.');
            const parsed = await global.shp(await file.arrayBuffer());
            const list = Array.isArray(parsed) ? parsed : [parsed];
            for (let i = 0; i < list.length; i++) {
              const fc = list[i];
              const nm = list.length > 1 ? `${baseName}_${fc.fileName || i + 1}` : baseName;
              const rec = addCustomVectorLayer(nm, fc, { kind: 'upload' });
              if (rec) showToast(`Shapefile "${nm}" dimuat (${rec.geojson.features.length} fitur).`, 'ok');
            }
          } else if (ext === 'kml') {
            const fc = parseKmlToGeoJSON(await file.text());
            const rec = addCustomVectorLayer(baseName, fc, { kind: 'upload' });
            if (rec) showToast(`KML "${baseName}" dimuat (${rec.geojson.features.length} fitur).`, 'ok');
          } else if (ext === 'kmz') {
            if (!global.JSZip) throw new Error('Library JSZip belum termuat.');
            const zip = await global.JSZip.loadAsync(await file.arrayBuffer());
            const kmlEntry = Object.keys(zip.files).find(n => n.toLowerCase().endsWith('.kml'));
            if (!kmlEntry) throw new Error('Arsip KMZ tidak berisi file .kml.');
            const fc = parseKmlToGeoJSON(await zip.files[kmlEntry].async('text'));
            const rec = addCustomVectorLayer(baseName, fc, { kind: 'upload' });
            if (rec) showToast(`KMZ "${baseName}" dimuat (${rec.geojson.features.length} fitur).`, 'ok');
          } else if (ext === 'csv') {
            const fc = parseCsvToGeoJSON(await file.text());
            const rec = addCustomVectorLayer(baseName, fc, { kind: 'upload' });
            if (rec) showToast(`CSV "${baseName}" dimuat (${rec.geojson.features.length} titik).`, 'ok');
          } else if (ext === 'tif' || ext === 'tiff') {
            await renderUploadedGeoTiff(file, baseName);
          } else {
            showToast(`Format .${ext} tidak didukung. Gunakan SHP (.zip), GeoJSON, KML/KMZ, CSV, atau GeoTIFF.`, 'warn', 5000);
          }
        } catch (err) {
          console.error('[GIS Upload]', err);
          showToast(`Gagal memuat "${file.name}": ${err.message}`, 'err', 5500);
        }
      }
    } finally {
      setBusy(false);
    }
  }

  // =========================================================================
  // PNG Raster Sampler & Dual-Engine Raster Clipper (Web PNG + GeoTIFF/COG)
  // =========================================================================
  function loadOverlayImage(path) {
    if (imageCache.has(path)) return imageCache.get(path);
    const p = new Promise((resolve, reject) => {
      const img = new Image();
      if (!path.startsWith('data:')) img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Gagal memuat citra raster: ${path}`));
      img.src = path;
    });
    imageCache.set(path, p);
    return p;
  }

  function decodeClassRgb(r, g, b) {
    let best = 1;
    let bestDist = Infinity;
    for (const c of CLASS_COLORS) {
      const d = (r - c.rgb[0]) ** 2 + (g - c.rgb[1]) ** 2 + (b - c.rgb[2]) ** 2;
      if (d < bestDist) { bestDist = d; best = c.cls; }
    }
    return best;
  }

  function decodeLutRgb(r, g, b, lut) {
    let bestIdx = 1;
    let bestDist = Infinity;
    for (let i = 1; i < 256; i++) {
      const c = lut[i];
      const d = (r - c[0]) ** 2 + (g - c[1]) ** 2 + (b - c[2]) ** 2;
      if (d < bestDist) { bestDist = d; bestIdx = i; }
    }
    return (bestIdx - 1) / 254;
  }

  async function sampleFloodPointFromOverlays(lat, lon, rp = 'rp100') {
    const out = { classes: null, index: null, depth: null, kab: null, tainted: false };
    if (typeof FLOOD_LAYERS_MANIFEST === 'undefined' || !FLOOD_LAYERS_MANIFEST) return out;
    const rpLayers = (FLOOD_LAYERS_MANIFEST.layers || {})[rp];
    if (!rpLayers) return out;

    const [mx, my] = lonLatTo3857(lon, lat);
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 1;
    sampleCanvas.height = 1;
    const sctx = sampleCanvas.getContext('2d', { willReadFrequently: true });

    for (const key of ['classes', 'index', 'depth']) {
      const lmap = rpLayers[key] || {};
      for (const item of Object.values(lmap)) {
        const [[s, w], [n, e]] = item.bounds;
        if (lat < s || lat > n || lon < w || lon > e) continue;
        try {
          const img = await loadOverlayImage(item.path);
          const [minX, minY] = lonLatTo3857(w, s);
          const [maxX, maxY] = lonLatTo3857(e, n);
          const px = Math.floor(((mx - minX) / (maxX - minX)) * img.naturalWidth);
          const py = Math.floor(((maxY - my) / (maxY - minY)) * img.naturalHeight);
          if (px < 0 || px >= img.naturalWidth || py < 0 || py >= img.naturalHeight) continue;

          sctx.clearRect(0, 0, 1, 1);
          sctx.drawImage(img, px, py, 1, 1, 0, 0, 1, 1);
          const rgba = sctx.getImageData(0, 0, 1, 1).data;
          if (rgba[3] < 20) continue;

          out.kab = out.kab || item.name;
          if (key === 'classes') {
            const cls = decodeClassRgb(rgba[0], rgba[1], rgba[2]);
            out.classes = CLASS_COLORS.find(c => c.cls === cls);
          } else if (key === 'index') {
            out.index = decodeLutRgb(rgba[0], rgba[1], rgba[2], INDEX_LUT);
          } else if (key === 'depth') {
            const frac = decodeLutRgb(rgba[0], rgba[1], rgba[2], DEPTH_LUT);
            out.depth = 0.15 + frac * (3.50 - 0.15);
          }
          break;
        } catch (err) {
          if (err.name === 'SecurityError') out.tainted = true;
        }
      }
    }
    return out;
  }

  function rasterizeMask3857(canvas, maskFeatures4326, outMinX, outMaxY, pxW, pxH) {
    const cctx = canvas.getContext('2d');
    cctx.fillStyle = '#000';
    cctx.fillRect(0, 0, canvas.width, canvas.height);
    cctx.fillStyle = '#fff';
    cctx.beginPath();
    for (const f of maskFeatures4326) {
      const g = f.geometry || f;
      const polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
      for (const rings of polys) {
        for (const ring of rings) {
          for (let i = 0; i < ring.length; i++) {
            const [mx, my] = lonLatTo3857(ring[i][0], ring[i][1]);
            const px = (mx - outMinX) / pxW;
            const py = (outMaxY - my) / pxH;
            if (i === 0) cctx.moveTo(px, py);
            else cctx.lineTo(px, py);
          }
          cctx.closePath();
        }
      }
    }
    cctx.fill('evenodd');
  }

  async function clipFloodOverlayRaster(rasterRec, maskFeatures4326) {
    if (!global.GeoTIFF) throw new Error('Library GeoTIFF.js belum termuat.');
    const rpLayers = (FLOOD_LAYERS_MANIFEST.layers || {})[rasterRec.rp];
    const layerMap = rpLayers ? rpLayers[rasterRec.layerKey] : null;
    if (!layerMap) throw new Error('Manifest layer bahaya banjir tidak ditemukan.');

    // Compute union bbox of mask in WGS84 and EPSG:3857
    const maskFc = { type: 'FeatureCollection', features: maskFeatures4326 };
    const [mWest, mSouth, mEast, mNorth] = global.turf.bbox(maskFc);
    const [outMinX, outMinY] = lonLatTo3857(mWest, mSouth);
    const [outMaxX, outMaxY] = lonLatTo3857(mEast, mNorth);
    const spanX = outMaxX - outMinX;
    const spanY = outMaxY - outMinY;
    if (spanX <= 0 || spanY <= 0) throw new Error('Luas poligon pemotong tidak valid.');

    // Find overlapping Kabupaten/Kota raster overlays
    const overlapping = Object.values(layerMap).filter(item => {
      const [[s, w], [n, e]] = item.bounds;
      return !(e < mWest || w > mEast || n < mSouth || s > mNorth);
    });
    if (!overlapping.length) {
      throw new Error('Poligon pemotong tidak beririsan dengan area model banjir Sumatera Barat.');
    }

    // Choose crisp native pixel size matching source overlays, capped at 1600px max dim for browser RAM safety
    let bestPx = Infinity;
    for (const item of overlapping) {
      const [[s, w], [n, e]] = item.bounds;
      const [x0, y0] = lonLatTo3857(w, s);
      const [x1, y1] = lonLatTo3857(e, n);
      const rx = (x1 - x0) / (item.width || 1024);
      const ry = (y1 - y0) / (item.height || 1024);
      bestPx = Math.min(bestPx, rx, ry);
    }
    const maxDim = 1600;
    const minPxFromCap = Math.max(spanX, spanY) / maxDim;
    const pxSize = Math.max(bestPx, minPxFromCap);
    const outW = Math.max(2, Math.min(maxDim, Math.round(spanX / pxSize)));
    const outH = Math.max(2, Math.min(maxDim, Math.round(spanY / pxSize)));
    const pxW = spanX / outW;
    const pxH = spanY / outH;

    // Composite overlapping overlays onto EPSG:3857 canvas
    const dataCanvas = document.createElement('canvas');
    dataCanvas.width = outW;
    dataCanvas.height = outH;
    const dctx = dataCanvas.getContext('2d', { willReadFrequently: true });
    dctx.imageSmoothingEnabled = rasterRec.layerKey !== 'classes';

    for (const item of overlapping) {
      const img = await loadOverlayImage(item.path);
      const [[s, w], [n, e]] = item.bounds;
      const [ix0, iy0] = lonLatTo3857(w, s);
      const [ix1, iy1] = lonLatTo3857(e, n);
      const dx = (ix0 - outMinX) / pxW;
      const dy = (outMaxY - iy1) / pxH;
      const dw = (ix1 - ix0) / pxW;
      const dh = (iy1 - iy0) / pxH;
      dctx.drawImage(img, dx, dy, dw, dh);
    }

    let imgRgba;
    try {
      imgRgba = dctx.getImageData(0, 0, outW, outH);
    } catch (err) {
      if (err.name === 'SecurityError') {
        throw new Error('Browser memblokir pembacaan piksel pada mode file://. Jalankan lewat server lokal (http://localhost), online hosting, atau versi Portable HTML.');
      }
      throw err;
    }

    // Build polygon mask canvas
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = outW;
    maskCanvas.height = outH;
    rasterizeMask3857(maskCanvas, maskFeatures4326, outMinX, outMaxY, pxW, pxH);
    const maskPx = maskCanvas.getContext('2d').getImageData(0, 0, outW, outH).data;

    // Decode pixels, mask outside AOI, accumulate geodesic zonal statistics
    const latMid = (mSouth + mNorth) * 0.5;
    const cos2 = Math.pow(Math.cos((latMid * Math.PI) / 180), 2);
    const pixelAreaHa = (pxW * pxH * cos2) / 10000;

    const totalPixels = outW * outH;
    const isClasses = rasterRec.layerKey === 'classes';
    const isIndex = rasterRec.layerKey === 'index';
    const outArr = isClasses ? new Uint8Array(totalPixels) : new Float32Array(totalPixels);
    const nodataVal = isClasses ? 0 : -9999;

    const srcPx = imgRgba.data;
    let aoiPixels = 0;
    let floodedPixels = 0;
    const classCounts = { 1: 0, 2: 0, 3: 0 };
    let valSum = 0;
    let valMax = -Infinity;
    let valMin = Infinity;

    for (let i = 0; i < totalPixels; i++) {
      const off = i * 4;
      if (maskPx[off] < 128) {
        srcPx[off + 3] = 0;
        outArr[i] = nodataVal;
        continue;
      }
      aoiPixels++;
      if (srcPx[off + 3] < 24) {
        srcPx[off + 3] = 0;
        outArr[i] = nodataVal;
        continue;
      }
      floodedPixels++;
      const r = srcPx[off], g = srcPx[off + 1], b = srcPx[off + 2];
      if (isClasses) {
        const cls = decodeClassRgb(r, g, b);
        outArr[i] = cls;
        classCounts[cls]++;
      } else if (isIndex) {
        const val = decodeLutRgb(r, g, b, INDEX_LUT);
        outArr[i] = val;
        valSum += val;
        if (val > valMax) valMax = val;
        if (val < valMin) valMin = val;
        if (val < 0.333) classCounts[1]++;
        else if (val <= 0.666) classCounts[2]++;
        else classCounts[3]++;
      } else {
        const frac = decodeLutRgb(r, g, b, DEPTH_LUT);
        const depthM = 0.15 + frac * (3.50 - 0.15);
        outArr[i] = depthM;
        valSum += depthM;
        if (depthM > valMax) valMax = depthM;
        if (depthM < valMin) valMin = depthM;
        if (depthM < 0.76) classCounts[1]++;
        else if (depthM <= 1.50) classCounts[2]++;
        else classCounts[3]++;
      }
    }

    // Put masked RGBA back onto dataCanvas for transparent map preview
    dctx.putImageData(imgRgba, 0, 0);
    const previewUrl = dataCanvas.toDataURL('image/png');

    // Write QGIS-ready georeferenced EPSG:3857 GeoTIFF
    const metadata = {
      width: outW,
      height: outH,
      ModelPixelScale: [pxW, pxH, 0],
      ModelTiepoint: [0, 0, 0, outMinX, outMaxY, 0],
      GeoKeyDirectory: GEO_KEY_DIR_3857,
      GDAL_NODATA: `${nodataVal}\0`,
      SampleFormat: [isClasses ? 1 : 3],
      BitsPerSample: [isClasses ? 8 : 32]
    };
    const tiffBuf = await global.GeoTIFF.writeArrayBuffer(outArr, metadata);
    const tifBlob = new Blob([tiffBuf], { type: 'image/tiff' });

    const aoiAreaHa = aoiPixels * pixelAreaHa;
    const floodedHa = floodedPixels * pixelAreaHa;
    const rendahHa = classCounts[1] * pixelAreaHa;
    const sedangHa = classCounts[2] * pixelAreaHa;
    const tinggiHa = classCounts[3] * pixelAreaHa;

    const stats = {
      layerKey: rasterRec.layerKey,
      layerTitle: rasterRec.title,
      width: outW,
      height: outH,
      pixelSizeM: Math.round(pxW * Math.sqrt(cos2)),
      aoiAreaHa,
      floodedHa,
      floodedPct: aoiAreaHa > 0 ? (floodedHa / aoiAreaHa) * 100 : 0,
      rendahHa,
      sedangHa,
      tinggiHa,
      rendahPct: aoiAreaHa > 0 ? (rendahHa / aoiAreaHa) * 100 : 0,
      sedangPct: aoiAreaHa > 0 ? (sedangHa / aoiAreaHa) * 100 : 0,
      tinggiPct: aoiAreaHa > 0 ? (tinggiHa / aoiAreaHa) * 100 : 0,
      valMean: floodedPixels > 0 ? valSum / floodedPixels : null,
      valMax: floodedPixels > 0 ? valMax : null,
      valMin: floodedPixels > 0 ? valMin : null,
      isPreviewResolution: true
    };

    const statsCsv = [
      'Parameter,Nilai,Satuan',
      `Layer,"${rasterRec.title}",-`,
      `Resolusi_Grid_Clip,${stats.pixelSizeM},meter`,
      `Luas_Wilayah_Potong,${aoiAreaHa.toFixed(2)},ha`,
      `Total_Tergenang,${floodedHa.toFixed(2)},ha`,
      `Persentase_Tergenang,${stats.floodedPct.toFixed(2)},%`,
      `Kelas_Rendah (<0.76m),${rendahHa.toFixed(2)},ha`,
      `Kelas_Sedang (0.76-1.50m),${sedangHa.toFixed(2)},ha`,
      `Kelas_Tinggi (>1.50m),${tinggiHa.toFixed(2)},ha`,
      ...(stats.valMean !== null ? [
        `Nilai_Rata2,${stats.valMean.toFixed(3)},${isIndex ? 'indeks' : 'meter'}`,
        `Nilai_Maksimum,${stats.valMax.toFixed(3)},${isIndex ? 'indeks' : 'meter'}`
      ] : [])
    ].join('\n');

    return {
      tifBlob,
      previewUrl,
      bounds: [[mSouth, mWest], [mNorth, mEast]],
      stats,
      statsCsv
    };
  }

  async function clipUploadedGeoTiff(rasterRec, maskFeatures4326) {
    if (!rasterRec.fileBlob) throw new Error('File GeoTIFF sumber tidak ditemukan.');
    const tiff = await global.GeoTIFF.fromBlob(rasterRec.fileBlob);
    const img = await tiff.getImage();
    const srcBbox = img.getBoundingBox();
    const w = img.getWidth();
    const h = img.getHeight();
    const gk = img.geoKeys || {};
    const is3857 = gk.ProjectedCSTypeGeoKey === 3857 || Math.abs(srcBbox[0]) > 180;

    const maskFc = { type: 'FeatureCollection', features: maskFeatures4326 };
    const [mW, mS, mE, mN] = global.turf.bbox(maskFc);
    const [mMinX, mMinY] = is3857 ? lonLatTo3857(mW, mS) : [mW, mS];
    const [mMaxX, mMaxY] = is3857 ? lonLatTo3857(mE, mN) : [mE, mN];

    const iMinX = Math.max(srcBbox[0], mMinX);
    const iMinY = Math.max(srcBbox[1], mMinY);
    const iMaxX = Math.min(srcBbox[2], mMaxX);
    const iMaxY = Math.min(srcBbox[3], mMaxY);
    if (iMinX >= iMaxX || iMinY >= iMaxY) {
      throw new Error('Poligon pemotong tidak beririsan dengan batas GeoTIFF.');
    }

    const resX = (srcBbox[2] - srcBbox[0]) / w;
    const resY = (srcBbox[3] - srcBbox[1]) / h;
    const x0 = Math.max(0, Math.floor((iMinX - srcBbox[0]) / resX));
    const x1 = Math.min(w, Math.ceil((iMaxX - srcBbox[0]) / resX));
    const y0 = Math.max(0, Math.floor((srcBbox[3] - iMaxY) / resY));
    const y1 = Math.min(h, Math.ceil((srcBbox[3] - iMinY) / resY));
    const outW = x1 - x0;
    const outH = y1 - y0;
    if (outW * outH > 12_000_000) {
      throw new Error(`Area clip terlalu besar (${outW}\u00d7${outH} piksel). Perkecil poligon pemotong.`);
    }

    const rasters = await img.readRasters({ window: [x0, y0, x1, y1] });
    const band = rasters[0];
    const srcNod = img.getGDALNoData();
    const isFloat = band instanceof Float32Array || band instanceof Float64Array;
    const nodataVal = srcNod !== null ? srcNod : (isFloat ? -9999 : 0);

    const outMinX = srcBbox[0] + x0 * resX;
    const outMaxY = srcBbox[3] - y0 * resY;

    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = outW;
    maskCanvas.height = outH;
    const mctx = maskCanvas.getContext('2d');
    mctx.fillStyle = '#000';
    mctx.fillRect(0, 0, outW, outH);
    mctx.fillStyle = '#fff';
    mctx.beginPath();
    for (const f of maskFeatures4326) {
      const g = f.geometry || f;
      const polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
      for (const rings of polys) {
        for (const ring of rings) {
          for (let i = 0; i < ring.length; i++) {
            const [cx, cy] = is3857 ? lonLatTo3857(ring[i][0], ring[i][1]) : [ring[i][0], ring[i][1]];
            const px = (cx - outMinX) / resX;
            const py = (outMaxY - cy) / resY;
            if (i === 0) mctx.moveTo(px, py); else mctx.lineTo(px, py);
          }
          mctx.closePath();
        }
      }
    }
    mctx.fill('evenodd');
    const maskPx = mctx.getImageData(0, 0, outW, outH).data;

    const outArr = new band.constructor(band.length);
    let vmin = Infinity, vmax = -Infinity;
    for (let i = 0; i < band.length; i++) {
      if (maskPx[i * 4] < 128) {
        outArr[i] = nodataVal;
      } else {
        const v = band[i];
        outArr[i] = v;
        if (Number.isFinite(v) && v !== nodataVal && Math.abs(v) < 1e20) {
          if (v < vmin) vmin = v;
          if (v > vmax) vmax = v;
        }
      }
    }

    const tifBuf = await global.GeoTIFF.writeArrayBuffer(outArr, {
      width: outW,
      height: outH,
      ModelPixelScale: [resX, resY, 0],
      ModelTiepoint: [0, 0, 0, outMinX, outMaxY, 0],
      GeoKeyDirectory: is3857 ? GEO_KEY_DIR_3857 : GEO_KEY_DIR_4326,
      GDAL_NODATA: `${nodataVal}\0`,
      SampleFormat: [isFloat ? 3 : 1],
      BitsPerSample: [band.BYTES_PER_ELEMENT * 8]
    });
    const tifBlob = new Blob([tifBuf], { type: 'image/tiff' });

    // Preview canvas
    const prevCanvas = document.createElement('canvas');
    prevCanvas.width = outW;
    prevCanvas.height = outH;
    const pctx = prevCanvas.getContext('2d');
    const pImg = pctx.createImageData(outW, outH);
    const span = (vmax - vmin) || 1;
    for (let i = 0; i < outArr.length; i++) {
      const v = outArr[i];
      const off = i * 4;
      if (!Number.isFinite(v) || v === nodataVal || Math.abs(v) > 1e20) { pImg.data[off + 3] = 0; continue; }
      const idx = Math.max(1, Math.min(255, Math.round(1 + ((v - vmin) / span) * 254)));
      const rgb = DEPTH_LUT[idx];
      pImg.data[off] = rgb[0]; pImg.data[off + 1] = rgb[1]; pImg.data[off + 2] = rgb[2]; pImg.data[off + 3] = 225;
    }
    pctx.putImageData(pImg, 0, 0);

    const outMaxX = outMinX + outW * resX;
    const outMinY = outMaxY - outH * resY;
    const sw = is3857 ? merc3857ToLonLat(outMinX, outMinY) : [outMinX, outMinY];
    const ne = is3857 ? merc3857ToLonLat(outMaxX, outMaxY) : [outMaxX, outMaxY];

    return {
      tifBlob,
      previewUrl: prevCanvas.toDataURL('image/png'),
      bounds: [[sw[1], sw[0]], [ne[1], ne[0]]],
      stats: null,
      statsCsv: null
    };
  }

  // =========================================================================
  // 2. CLICK-TO-IDENTIFY (DD/DMS + Admin + Flood Values + Uploaded Vectors)
  // =========================================================================
  function lookupAdminAtPoint(lon, lat) {
    const pt = global.turf.point([lon, lat]);
    const findIn = (fc) => {
      if (!fc || !fc.features) return null;
      for (const f of fc.features) {
        const bb = f._bbox || (f._bbox = safeFeatureBbox(f));
        if (bb && (lon < bb[0] || lon > bb[2] || lat < bb[1] || lat > bb[3])) continue;
        try {
          if (global.turf.booleanPointInPolygon(pt, f)) return f.properties || {};
        } catch (_) { /* ignore */ }
      }
      return null;
    };
    const desa = typeof ADMIN_DESAKEL_GEOJSON !== 'undefined' ? findIn(ADMIN_DESAKEL_GEOJSON) : null;
    if (desa) {
      return {
        desa: desa.WADMKD || desa.NAMOBJ || '-',
        kec: desa.WADMKC || '-',
        kab: desa.WADMKK || '-'
      };
    }
    const kec = typeof ADMIN_KECAMATAN_GEOJSON !== 'undefined' ? findIn(ADMIN_KECAMATAN_GEOJSON) : null;
    if (kec) return { desa: '-', kec: kec.WADMKC || '-', kab: kec.WADMKK || '-' };
    const kab = typeof ADMIN_KABUPATEN_GEOJSON !== 'undefined' ? findIn(ADMIN_KABUPATEN_GEOJSON) : null;
    if (kab) return { desa: '-', kec: '-', kab: kab.WADMKK || kab.NAMOBJ || '-' };
    return null;
  }

  function lookupCustomVectorsAtPoint(lon, lat) {
    const pt = global.turf.point([lon, lat]);
    const hits = [];
    const tolKm = Math.max(0.03, 18 / Math.pow(2, map.getZoom()));
    for (const rec of customLayers.values()) {
      if (!rec.isVector || !rec.visible) continue;
      for (const f of rec.geojson.features) {
        const g = f.geometry;
        if (!g) continue;
        let matched = false;
        try {
          if (g.type.includes('Polygon')) {
            matched = global.turf.booleanPointInPolygon(pt, f);
          } else if (g.type.includes('Point')) {
            const c = g.type === 'Point' ? g.coordinates : g.coordinates[0];
            matched = global.turf.distance(pt, global.turf.point(c), { units: 'kilometers' }) <= tolKm;
          } else if (g.type.includes('Line')) {
            const d = global.turf.pointToLineDistance(pt, f, { units: 'kilometers' });
            matched = d <= tolKm;
          }
        } catch (_) { /* ignore */ }
        if (matched) {
          hits.push({ layer: rec.title, properties: f.properties || {} });
          break;
        }
      }
    }
    return hits;
  }

  async function runIdentifyAt(latlng) {
    const lat = latlng.lat;
    const lon = latlng.lng;
    const outEl = document.getElementById('gis-identify-result');
    if (!outEl) return;

    if (identifyMarker) map.removeLayer(identifyMarker);
    identifyMarker = L.circleMarker([lat, lon], {
      pane: 'drawMeasurePane',
      radius: 7,
      color: '#ffffff',
      weight: 2,
      fillColor: '#38bdf8',
      fillOpacity: 0.95
    }).addTo(map);

    outEl.innerHTML = `<div class="gis-empty-hint"><i class="fa-solid fa-spinner fa-spin"></i> Membaca data di titik klik...</div>`;

    const rp = (ctx && ctx.getActiveFloodRp) ? ctx.getActiveFloodRp() : 'rp100';
    const [admin, flood, customHits] = await Promise.all([
      Promise.resolve(lookupAdminAtPoint(lon, lat)),
      sampleFloodPointFromOverlays(lat, lon, rp),
      Promise.resolve(lookupCustomVectorsAtPoint(lon, lat))
    ]);

    const ddStr = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
    const dmsStr = `${ddToDms(lat, true)}, ${ddToDms(lon, false)}`;

    let floodHtml = '';
    if (flood.tainted) {
      floodHtml = `<div class="gis-note-warn">Nilai piksel raster tidak dapat dibaca pada mode <code>file://</code>. Buka via server lokal / online hosting / Portable HTML.</div>`;
    } else if (flood.classes || flood.index !== null || flood.depth !== null) {
      const clsBadge = flood.classes
        ? `<span class="gis-cls-pill" style="background:${flood.classes.hex}24;color:${flood.classes.hex};border-color:${flood.classes.hex}66;">${esc(flood.classes.label)}</span>`
        : '<span style="color:#94a3b8;">-</span>';
      floodHtml = `
        <div class="gis-kv-grid">
          <div class="gis-kv"><span>Kelas Bahaya (${rp.toUpperCase()})</span><div>${clsBadge}</div></div>
          <div class="gis-kv"><span>Indeks Bahaya (0-1)</span><strong>${flood.index !== null ? flood.index.toFixed(2) : '-'}</strong></div>
          <div class="gis-kv"><span>Est. Kedalaman</span><strong>${flood.depth !== null ? `${flood.depth.toFixed(2)} m` : '-'}</strong></div>
        </div>
      `;
    } else {
      floodHtml = `<div class="gis-note-ok"><i class="fa-solid fa-shield-halved"></i> Tidak terdeteksi genangan model (${rp.toUpperCase()}, &lt; 0,15 m) di titik ini.</div>`;
    }

    const adminHtml = admin
      ? `<div class="gis-kv-grid">
          <div class="gis-kv"><span>Desa / Nagari</span><strong>${esc(admin.desa)}</strong></div>
          <div class="gis-kv"><span>Kecamatan</span><strong>${esc(admin.kec)}</strong></div>
          <div class="gis-kv"><span>Kabupaten / Kota</span><strong>${esc(admin.kab)}</strong></div>
        </div>`
      : `<div class="gis-empty-hint" style="padding:4px 0;">Di luar batas administrasi Sumatera Barat.</div>`;

    let customHtml = '';
    if (customHits.length) {
      customHtml = customHits.map(h => {
        const rows = Object.entries(h.properties).filter(([, v]) => v !== null && v !== undefined && typeof v !== 'object').slice(0, 8)
          .map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(String(v))}</td></tr>`).join('');
        return `<div class="gis-id-card"><h4><i class="fa-solid fa-layer-group"></i> ${esc(h.layer)}</h4><table class="gis-mini-table">${rows}</table></div>`;
      }).join('');
    }

    outEl.innerHTML = `
      <div class="gis-id-card">
        <h4><i class="fa-solid fa-location-crosshairs"></i> Koordinat Titik</h4>
        <div class="gis-coord-row">
          <span class="gis-coord-lbl">DD</span>
          <code>${esc(ddStr)}</code>
          <button type="button" class="gis-icon-btn" data-copy="${esc(ddStr)}" title="Salin DD"><i class="fa-regular fa-copy"></i></button>
        </div>
        <div class="gis-coord-row">
          <span class="gis-coord-lbl">DMS</span>
          <code>${esc(dmsStr)}</code>
          <button type="button" class="gis-icon-btn" data-copy="${esc(dmsStr)}" title="Salin DMS"><i class="fa-regular fa-copy"></i></button>
        </div>
      </div>
      <div class="gis-id-card">
        <h4><i class="fa-solid fa-map-pin"></i> Wilayah Administrasi</h4>
        ${adminHtml}
      </div>
      <div class="gis-id-card">
        <h4><i class="fa-solid fa-water"></i> Model Bahaya Banjir (${rp.toUpperCase()})</h4>
        ${floodHtml}
      </div>
      ${customHtml}
    `;

    outEl.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.copy).then(() => {
          showToast('Koordinat disalin ke clipboard.', 'ok', 2000);
        });
      });
    });
  }

  function setIdentifyMode(enabled) {
    identifyActive = enabled;
    if (enabled) stopDrawingMode(false);
    const btn = document.getElementById('gis-btn-identify-toggle');
    if (btn) {
      btn.classList.toggle('is-active', enabled);
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btn.innerHTML = enabled
        ? '<i class="fa-solid fa-crosshairs"></i> Mode Identify: AKTIF (Klik Peta)'
        : '<i class="fa-solid fa-crosshairs"></i> Aktifkan Mode Identify';
    }
    map.getContainer().classList.toggle('gis-cursor-crosshair', enabled || Boolean(drawMode));
  }

  // =========================================================================
  // 3. INTERACTIVE DRAWING & GEODESIC MEASUREMENT (Leaflet + Turf.js)
  // =========================================================================
  function clearTempDrawGraphics() {
    if (drawLayerGroup) drawLayerGroup.clearLayers();
    drawTempLine = null;
    drawTempPoly = null;
    drawTempTip = null;
  }

  function stopDrawingMode(keepClipGraphic = true) {
    if (drawMode === 'clip-poly' && keepClipGraphic && drawPoints.length >= 3) {
      finalizeClipPolygon();
    }
    drawMode = null;
    drawPoints = [];
    if (!keepClipGraphic) clearTempDrawGraphics();
    map.doubleClickZoom.enable();
    map.getContainer().classList.toggle('gis-cursor-crosshair', identifyActive);
    updateMeasureButtonsUI();
    updateClipDrawStatus();
  }

  function startDrawingMode(mode) {
    setIdentifyMode(false);
    drawMode = mode;
    drawPoints = [];
    clearTempDrawGraphics();
    if (mode === 'clip-poly') {
      clipDrawnFeature = null;
      if (clipPreviewLayerGroup) clipPreviewLayerGroup.clearLayers();
    }
    map.doubleClickZoom.disable();
    map.getContainer().classList.add('gis-cursor-crosshair');
    updateMeasureButtonsUI();
    updateClipDrawStatus();
  }

  function updateMeasureButtonsUI() {
    const bLine = document.getElementById('gis-btn-measure-line');
    const bArea = document.getElementById('gis-btn-measure-area');
    const bUndo = document.getElementById('gis-btn-measure-undo');
    const bDone = document.getElementById('gis-btn-measure-finish');
    if (bLine) bLine.classList.toggle('is-active', drawMode === 'measure-line');
    if (bArea) bArea.classList.toggle('is-active', drawMode === 'measure-area');
    const isMeas = drawMode === 'measure-line' || drawMode === 'measure-area';
    if (bUndo) bUndo.disabled = !isMeas || drawPoints.length === 0;
    if (bDone) bDone.disabled = !isMeas || (drawMode === 'measure-line' ? drawPoints.length < 2 : drawPoints.length < 3);
  }

  function updateClipDrawStatus() {
    const status = document.getElementById('gis-clip-draw-status');
    const finishBtn = document.getElementById('gis-btn-clip-finish-draw');
    const undoBtn = document.getElementById('gis-btn-clip-undo-draw');
    if (!status) return;
    if (drawMode === 'clip-poly') {
      status.textContent = `Menggambar poligon (${drawPoints.length} titik). Klik peta untuk tambah titik, klik dua kali / tekan "Selesai".`;
      if (finishBtn) finishBtn.disabled = drawPoints.length < 3;
      if (undoBtn) undoBtn.disabled = drawPoints.length === 0;
    } else if (clipDrawnFeature) {
      const ha = global.turf.area(clipDrawnFeature) / 10000;
      status.textContent = `Poligon pemotong siap (${formatArea(ha * 10000)}). Klik "Jalankan Clip".`;
      if (finishBtn) finishBtn.disabled = true;
      if (undoBtn) undoBtn.disabled = true;
    } else {
      status.textContent = 'Klik "Mulai Gambar Poligon" lalu klik titik-titik batas area di peta.';
      if (finishBtn) finishBtn.disabled = true;
      if (undoBtn) undoBtn.disabled = true;
    }
  }

  function redrawSketch(cursorLatLng = null) {
    if (!drawMode || !drawLayerGroup) return;
    clearTempDrawGraphics();

    const pts = cursorLatLng ? [...drawPoints, cursorLatLng] : [...drawPoints];
    // Vertex markers
    drawPoints.forEach((p, idx) => {
      L.circleMarker(p, {
        pane: 'drawMeasurePane',
        radius: idx === 0 ? 5.5 : 4,
        color: '#ffffff',
        weight: 1.5,
        fillColor: idx === 0 ? '#f59e0b' : '#38bdf8',
        fillOpacity: 1
      }).addTo(drawLayerGroup);
    });

    if (pts.length >= 2) {
      if (drawMode === 'measure-line') {
        drawTempLine = L.polyline(pts, {
          pane: 'drawMeasurePane',
          color: '#38bdf8',
          weight: 2.5,
          dashArray: '6, 5'
        }).addTo(drawLayerGroup);
        const lineFc = global.turf.lineString(pts.map(p => [p.lng, p.lat]));
        const lenM = global.turf.length(lineFc, { units: 'meters' });
        const last = pts[pts.length - 1];
        drawTempTip = L.tooltip({ permanent: true, direction: 'top', offset: [0, -8], className: 'gis-measure-tip' })
          .setLatLng(last)
          .setContent(formatLen(lenM))
          .addTo(drawLayerGroup);
        const resEl = document.getElementById('gis-measure-output');
        if (resEl) resEl.innerHTML = `<strong>Jarak Total:</strong> ${formatLen(lenM)} (${drawPoints.length} titik)`;
      } else {
        const ring = pts.length >= 3 ? [...pts, pts[0]] : pts;
        drawTempPoly = L.polygon(ring, {
          pane: 'drawMeasurePane',
          color: drawMode === 'clip-poly' ? '#f59e0b' : '#38bdf8',
          weight: 2.2,
          dashArray: '6, 5',
          fillColor: drawMode === 'clip-poly' ? '#f59e0b' : '#38bdf8',
          fillOpacity: 0.2
        }).addTo(drawLayerGroup);

        if (pts.length >= 3) {
          const polyCoords = ring.map(p => [p.lng, p.lat]);
          const polyFeat = global.turf.polygon([polyCoords]);
          const areaM2 = global.turf.area(polyFeat);
          const perimM = global.turf.length(global.turf.lineString(polyCoords), { units: 'meters' });
          const center = drawTempPoly.getBounds().getCenter();
          drawTempTip = L.tooltip({ permanent: true, direction: 'center', className: 'gis-measure-tip' })
            .setLatLng(center)
            .setContent(formatArea(areaM2))
            .addTo(drawLayerGroup);
          if (drawMode === 'measure-area') {
            const resEl = document.getElementById('gis-measure-output');
            if (resEl) resEl.innerHTML = `<strong>Luas:</strong> ${formatArea(areaM2)}<br><strong>Keliling:</strong> ${formatLen(perimM)}`;
          }
        }
      }
    }
    updateMeasureButtonsUI();
    updateClipDrawStatus();
  }

  function finalizeMeasure() {
    if (drawMode === 'measure-line' && drawPoints.length >= 2) {
      const line = L.polyline(drawPoints, { pane: 'drawMeasurePane', color: '#38bdf8', weight: 2.8 }).addTo(measureLayerGroup);
      const lenM = global.turf.length(global.turf.lineString(drawPoints.map(p => [p.lng, p.lat])), { units: 'meters' });
      L.tooltip({ permanent: true, direction: 'top', offset: [0, -8], className: 'gis-measure-tip' })
        .setLatLng(drawPoints[drawPoints.length - 1])
        .setContent(formatLen(lenM))
        .addTo(measureLayerGroup);
      showToast(`Pengukuran jarak selesai: ${formatLen(lenM)}`, 'ok', 3000);
      drawPoints = [];
      clearTempDrawGraphics();
      updateMeasureButtonsUI();
    } else if (drawMode === 'measure-area' && drawPoints.length >= 3) {
      const ring = [...drawPoints, drawPoints[0]];
      const poly = L.polygon(ring, {
        pane: 'drawMeasurePane',
        color: '#38bdf8',
        weight: 2.5,
        fillColor: '#38bdf8',
        fillOpacity: 0.22
      }).addTo(measureLayerGroup);
      const areaM2 = global.turf.area(global.turf.polygon([ring.map(p => [p.lng, p.lat])]));
      L.tooltip({ permanent: true, direction: 'center', className: 'gis-measure-tip' })
        .setLatLng(poly.getBounds().getCenter())
        .setContent(formatArea(areaM2))
        .addTo(measureLayerGroup);
      showToast(`Pengukuran luas selesai: ${formatArea(areaM2)}`, 'ok', 3000);
      drawPoints = [];
      clearTempDrawGraphics();
      updateMeasureButtonsUI();
    }
  }

  function finalizeClipPolygon() {
    if (drawPoints.length < 3) {
      showToast('Minimal 3 titik untuk membentuk poligon pemotong.', 'warn');
      return;
    }
    const ring = [...drawPoints, drawPoints[0]];
    const coords = ring.map(p => [p.lng, p.lat]);
    clipDrawnFeature = global.turf.polygon([coords], { sumber: 'Poligon Gambar Peta' });

    if (clipPreviewLayerGroup) {
      clipPreviewLayerGroup.clearLayers();
      L.polygon(ring, {
        pane: 'drawMeasurePane',
        color: '#f59e0b',
        weight: 2.5,
        dashArray: '6, 4',
        fillColor: '#f59e0b',
        fillOpacity: 0.16
      }).addTo(clipPreviewLayerGroup);
    }
    drawMode = null;
    drawPoints = [];
    clearTempDrawGraphics();
    map.doubleClickZoom.enable();
    map.getContainer().classList.toggle('gis-cursor-crosshair', identifyActive);
    updateClipDrawStatus();
    showToast('Poligon pemotong siap digunakan.', 'ok', 2500);
  }

  // =========================================================================
  // 4. CLIP TOOL (Vector & Raster + Perka BNPB Zonal Hazard Stats)
  // =========================================================================
  function populateAdminMaskUnits() {
    const tier = document.getElementById('gis-clip-admin-tier')?.value || 'kab';
    const filterTxt = (document.getElementById('gis-clip-admin-search')?.value || '').trim().toLowerCase();
    const sel = document.getElementById('gis-clip-admin-unit');
    if (!sel) return;

    const fc = tier === 'kab'
      ? (typeof ADMIN_KABUPATEN_GEOJSON !== 'undefined' ? ADMIN_KABUPATEN_GEOJSON : null)
      : tier === 'kec'
        ? (typeof ADMIN_KECAMATAN_GEOJSON !== 'undefined' ? ADMIN_KECAMATAN_GEOJSON : null)
        : (typeof ADMIN_DESAKEL_GEOJSON !== 'undefined' ? ADMIN_DESAKEL_GEOJSON : null);

    sel.innerHTML = '<option value="">-- Pilih wilayah --</option>';
    if (!fc || !fc.features) return;

    const items = fc.features.map((f, idx) => {
      const p = f.properties || {};
      const label = tier === 'kab'
        ? (p.WADMKK || p.NAMOBJ || `Kab ${idx + 1}`)
        : tier === 'kec'
          ? `Kec. ${p.WADMKC || '-'} (${p.WADMKK || ''})`
          : `${p.WADMKD || p.NAMOBJ || '-'} — Kec. ${p.WADMKC || '-'} (${p.WADMKK || ''})`;
      return { idx, label };
    }).filter(it => !filterTxt || it.label.toLowerCase().includes(filterTxt))
      .sort((a, b) => a.label.localeCompare(b.label, 'id'));

    items.slice(0, 400).forEach(it => {
      const o = document.createElement('option');
      o.value = String(it.idx);
      o.textContent = it.label;
      sel.appendChild(o);
    });
  }

  function getSelectedClipMask() {
    const mode = document.querySelector('input[name="gis-clip-mask-mode"]:checked')?.value || 'draw';
    if (mode === 'draw') {
      if (!clipDrawnFeature) throw new Error('Gambar poligon pemotong terlebih dahulu lalu klik "Selesai Gambar".');
      return { features: [clipDrawnFeature], label: 'Poligon_Gambar' };
    }
    if (mode === 'admin') {
      const tier = document.getElementById('gis-clip-admin-tier')?.value || 'kab';
      const idxStr = document.getElementById('gis-clip-admin-unit')?.value;
      if (idxStr === '' || idxStr === undefined) throw new Error('Pilih wilayah administrasi pemotong terlebih dahulu.');
      const fc = tier === 'kab' ? ADMIN_KABUPATEN_GEOJSON : tier === 'kec' ? ADMIN_KECAMATAN_GEOJSON : ADMIN_DESAKEL_GEOJSON;
      const feat = fc?.features?.[Number(idxStr)];
      if (!feat) throw new Error('Fitur administrasi tidak ditemukan.');
      const p = feat.properties || {};
      const label = tier === 'kab' ? (p.WADMKK || 'Kab') : tier === 'kec' ? `Kec_${p.WADMKC}` : `Desa_${p.WADMKD || p.NAMOBJ}`;
      return { features: [feat], label: sanitizeFilename(label) };
    }
    const maskId = document.getElementById('gis-clip-mask-layer')?.value;
    const maskRec = getRecordById(maskId);
    const maskFc = getRecordGeoJSON(maskRec);
    const polys = (maskFc?.features || []).filter(f => f?.geometry?.type?.includes('Polygon'));
    if (!polys.length) throw new Error('Pilih layer poligon pemotong yang valid.');
    return { features: polys, label: maskRec.shortTitle };
  }

  function safeTurfIntersect(a, b) {
    try {
      return global.turf.intersect(global.turf.featureCollection([a, b]));
    } catch (_) {
      return null;
    }
  }

  function safeTurfDifference(a, b) {
    try {
      return global.turf.difference(global.turf.featureCollection([a, b]));
    } catch (_) {
      return null;
    }
  }

  function unionPolygons(polyFeatures) {
    const polys = polyFeatures.filter(f => f?.geometry?.type?.includes('Polygon'));
    if (!polys.length) return null;
    if (polys.length === 1) return polys[0];
    let acc = polys[0];
    for (let i = 1; i < polys.length; i++) {
      try {
        const u = global.turf.union(global.turf.featureCollection([acc, polys[i]]));
        if (u) acc = u;
      } catch (_) { /* skip invalid */ }
    }
    return acc;
  }

  function renderRasterClipSummary(stats, resultName) {
    const box = document.getElementById('gis-clip-result-box');
    if (!box) return;
    if (!stats) {
      box.innerHTML = `
        <div class="gis-result-card">
          <h4><i class="fa-solid fa-check-circle" style="color:#34d399;"></i> Clip GeoTIFF Selesai</h4>
          <p style="font-size:11px;color:#cbd5e1;">Pratinjau hasil telah ditambahkan ke peta.</p>
          <div class="gis-btn-row">
            <button type="button" class="gis-btn gis-btn-primary" id="gis-dl-clip-tif"><i class="fa-solid fa-download"></i> Download GeoTIFF (.tif)</button>
          </div>
        </div>
      `;
    } else {
      const extraMetric = stats.valMean !== null
        ? `<div class="gis-stat-foot">Rata-rata: <strong>${stats.valMean.toFixed(2)} ${stats.layerKey === 'index' ? 'indeks' : 'm'}</strong> &bull; Maks: <strong>${stats.valMax.toFixed(2)} ${stats.layerKey === 'index' ? 'indeks' : 'm'}</strong></div>`
        : '';
      box.innerHTML = `
        <div class="gis-result-card">
          <h4><i class="fa-solid fa-chart-pie" style="color:#38bdf8;"></i> Ringkasan Luas Bahaya Banjir</h4>
          <div class="gis-stat-meta">Area Potong: <strong>${formatHa(stats.aoiAreaHa)} ha</strong> &bull; Tergenang: <strong>${formatHa(stats.floodedHa)} ha (${stats.floodedPct.toFixed(1)}%)</strong></div>
          <div class="gis-zonal-bars">
            <div class="gis-zonal-row">
              <span><i class="gis-dot" style="background:#34a853;"></i> Rendah (&lt;0,76 m)</span>
              <strong>${formatHa(stats.rendahHa)} ha (${stats.rendahPct.toFixed(1)}%)</strong>
            </div>
            <div class="gis-zonal-row">
              <span><i class="gis-dot" style="background:#fbbc05;"></i> Sedang (0,76-1,5 m)</span>
              <strong>${formatHa(stats.sedangHa)} ha (${stats.sedangPct.toFixed(1)}%)</strong>
            </div>
            <div class="gis-zonal-row">
              <span><i class="gis-dot" style="background:#ea4335;"></i> Tinggi (&gt;1,50 m)</span>
              <strong>${formatHa(stats.tinggiHa)} ha (${stats.tinggiPct.toFixed(1)}%)</strong>
            </div>
          </div>
          ${extraMetric}
          <div class="gis-stat-note">
            Grid hasil clip: ${stats.width}\u00d7${stats.height} px (~${stats.pixelSizeM} m, EPSG:3857) dari pratinjau WebGIS.
          </div>
          <div class="gis-btn-row">
            <button type="button" class="gis-btn gis-btn-primary" id="gis-dl-clip-tif"><i class="fa-solid fa-file-arrow-down"></i> GeoTIFF (.tif)</button>
            <button type="button" class="gis-btn" id="gis-dl-clip-csv"><i class="fa-solid fa-file-csv"></i> Ringkasan (.csv)</button>
          </div>
        </div>
      `;
    }

    document.getElementById('gis-dl-clip-tif')?.addEventListener('click', () => {
      if (lastRasterClipExport?.tifBlob) {
        downloadBlob(lastRasterClipExport.tifBlob, `${lastRasterClipExport.baseName}.tif`, 'image/tiff');
      }
    });
    document.getElementById('gis-dl-clip-csv')?.addEventListener('click', () => {
      if (lastRasterClipExport?.statsCsv) {
        downloadBlob(lastRasterClipExport.statsCsv, `${lastRasterClipExport.baseName}_ringkasan.csv`, 'text/csv;charset=utf-8');
      }
    });
  }

  async function runClipTool() {
    const inputId = document.getElementById('gis-clip-input')?.value;
    const inputRec = getRecordById(inputId);
    if (!inputRec) {
      showToast('Pilih layer input (raster atau vektor) terlebih dahulu.', 'warn');
      return;
    }

    let maskInfo;
    try {
      maskInfo = getSelectedClipMask();
    } catch (err) {
      showToast(err.message, 'warn');
      return;
    }

    setBusy(true, `Memproses Clip ${inputRec.title}...`);
    try {
      if (inputRec.isRaster) {
        const res = inputRec.kind === 'flood-raster'
          ? await clipFloodOverlayRaster(inputRec, maskInfo.features)
          : await clipUploadedGeoTiff(inputRec, maskInfo.features);

        const baseName = sanitizeFilename(`Clip_${inputRec.shortTitle}_${maskInfo.label}`);
        lastRasterClipExport = { tifBlob: res.tifBlob, pngDataUrl: res.previewUrl, statsCsv: res.statsCsv, baseName };

        addCustomRasterLayer(`Clip: ${inputRec.title} (${maskInfo.label})`, {
          previewUrl: res.previewUrl,
          bounds: res.bounds,
          tifBlob: res.tifBlob,
          statsCsv: res.statsCsv,
          width: res.stats?.width || 0,
          height: res.stats?.height || 0,
          kind: 'result',
          pixelated: inputRec.layerKey === 'classes',
          opacity: 0.88
        });
        renderRasterClipSummary(res.stats, baseName);
        showToast(`Clip raster selesai! Siap unduh GeoTIFF (${(res.tifBlob.size / 1024).toFixed(0)} KB).`, 'ok', 4500);
        return;
      }

      // Vector Clip
      const inFc = getRecordGeoJSON(inputRec);
      const maskUnion = unionPolygons(maskInfo.features);
      if (!maskUnion) throw new Error('Poligon pemotong tidak valid.');
      const maskBbox = safeFeatureBbox(maskUnion);
      const outFeats = [];

      for (const f of inFc.features || []) {
        if (!f || !f.geometry) continue;
        const fb = safeFeatureBbox(f);
        if (maskBbox && fb && !bboxOverlap(maskBbox, fb)) continue;
        const gt = f.geometry.type;
        if (gt.includes('Point')) {
          try {
            if (global.turf.booleanPointInPolygon(f, maskUnion)) outFeats.push(cloneFeatureCollection(f));
          } catch (_) { /* ignore */ }
        } else if (gt.includes('Polygon')) {
          const clipped = safeTurfIntersect(f, maskUnion);
          if (clipped) {
            clipped.properties = { ...(f.properties || {}) };
            outFeats.push(clipped);
          }
        } else {
          try {
            if (global.turf.booleanIntersects(f, maskUnion)) outFeats.push(cloneFeatureCollection(f));
          } catch (_) { /* ignore */ }
        }
      }

      if (!outFeats.length) {
        showToast('Operasi Clip tidak menghasilkan fitur yang beririsan.', 'warn');
        return;
      }

      const outFc = { type: 'FeatureCollection', features: outFeats };
      const title = `Clip: ${inputRec.title} (${maskInfo.label})`;
      addCustomVectorLayer(title, outFc, { kind: 'result', color: '#facc15', geomType: inputRec.geomType });
      openAttributeTable(outFc, title);
      const box = document.getElementById('gis-clip-result-box');
      if (box) {
        box.innerHTML = `<div class="gis-note-ok"><i class="fa-solid fa-check-circle"></i> Clip vektor selesai: <strong>${outFeats.length} fitur</strong> ditambahkan ke peta &amp; Tabel Atribut.</div>`;
      }
      showToast(`Clip vektor selesai: ${outFeats.length} fitur.`, 'ok');
    } catch (err) {
      console.error('[GIS Clip]', err);
      showToast(`Clip gagal: ${err.message}`, 'err', 5500);
    } finally {
      setBusy(false);
    }
  }

  // =========================================================================
  // 5. POLYGON OVERLAY (Intersection, Union, Difference via Turf.js)
  // =========================================================================
  function runOverlayTool() {
    const recA = getRecordById(document.getElementById('gis-overlay-a')?.value);
    const recB = getRecordById(document.getElementById('gis-overlay-b')?.value);
    const op = document.getElementById('gis-overlay-op')?.value || 'intersection';
    if (!recA || !recB) {
      showToast('Pilih Layer A dan Layer B (poligon) terlebih dahulu.', 'warn');
      return;
    }
    const featsA = (getRecordGeoJSON(recA)?.features || []).filter(f => f?.geometry?.type?.includes('Polygon'));
    const featsB = (getRecordGeoJSON(recB)?.features || []).filter(f => f?.geometry?.type?.includes('Polygon'));
    if (!featsA.length || !featsB.length) {
      showToast('Kedua layer harus memiliki fitur poligon.', 'warn');
      return;
    }

    setBusy(true, `Menjalankan Overlay (${op})...`);
    setTimeout(() => {
      try {
        const out = [];
        const bBoxes = featsB.map(f => safeFeatureBbox(f));
        if (op === 'intersection') {
          for (const a of featsA) {
            const ba = safeFeatureBbox(a);
            for (let j = 0; j < featsB.length; j++) {
              if (ba && bBoxes[j] && !bboxOverlap(ba, bBoxes[j])) continue;
              const r = safeTurfIntersect(a, featsB[j]);
              if (r) {
                r.properties = { ...(a.properties || {}), ...(featsB[j].properties || {}) };
                out.push(r);
              }
            }
          }
        } else if (op === 'union') {
          const u = unionPolygons([...featsA, ...featsB]);
          if (u) {
            u.properties = { operasi: 'union', layer_a: recA.title, layer_b: recB.title };
            out.push(u);
          }
        } else {
          const ub = unionPolygons(featsB);
          const bub = ub ? safeFeatureBbox(ub) : null;
          for (const a of featsA) {
            const ba = safeFeatureBbox(a);
            if (ba && bub && !bboxOverlap(ba, bub)) {
              out.push(cloneFeatureCollection(a));
              continue;
            }
            const r = ub ? safeTurfDifference(a, ub) : cloneFeatureCollection(a);
            if (r) {
              r.properties = { ...(a.properties || {}) };
              out.push(r);
            }
          }
        }

        if (!out.length) {
          showToast('Operasi Overlay tidak menghasilkan poligon.', 'warn');
          return;
        }
        const outFc = { type: 'FeatureCollection', features: out };
        const label = `Overlay ${op}: ${recA.shortTitle}`;
        addCustomVectorLayer(label, outFc, { kind: 'result', color: '#34d399', geomType: 'polygon' });
        openAttributeTable(outFc, label);
        showToast(`Overlay (${op}) selesai: ${out.length} poligon.`, 'ok');
      } catch (err) {
        console.error('[GIS Overlay]', err);
        showToast(`Overlay gagal: ${err.message}`, 'err', 5000);
      } finally {
        setBusy(false);
      }
    }, 30);
  }

  // =========================================================================
  // 6. CALCULATE GEOMETRY (Geodesic Area, Length, Lon/Lat)
  // =========================================================================
  function runGeometryTool() {
    const rec = getRecordById(document.getElementById('gis-geom-layer')?.value);
    if (!rec || !rec.isVector) {
      showToast('Pilih layer vektor terlebih dahulu.', 'warn');
      return;
    }
    const fc = cloneFeatureCollection(getRecordGeoJSON(rec));
    let totalAreaM2 = 0;
    let totalLenM = 0;
    let polyN = 0, lineN = 0, ptN = 0;

    for (const f of fc.features) {
      const g = f.geometry;
      if (!g) continue;
      f.properties = f.properties || {};
      if (g.type.includes('Polygon')) {
        const a = global.turf.area(f);
        f.properties.area_m2 = Math.round(a);
        f.properties.area_ha = Number((a / 1e4).toFixed(4));
        f.properties.area_km2 = Number((a / 1e6).toFixed(6));
        totalAreaM2 += a;
        polyN++;
      } else if (g.type.includes('Line')) {
        const l = global.turf.length(f, { units: 'meters' });
        f.properties.length_m = Math.round(l);
        f.properties.length_km = Number((l / 1e3).toFixed(4));
        totalLenM += l;
        lineN++;
      } else if (g.type.includes('Point')) {
        let c = g.coordinates;
        while (Array.isArray(c[0])) c = c[0];
        f.properties.lon = Number(c[0].toFixed(6));
        f.properties.lat = Number(c[1].toFixed(6));
        ptN++;
      }
    }

    // If custom layer, persist new geometry columns right on the layer record
    if (customLayers.has(rec.id)) {
      rec.geojson = fc;
    }

    const summaryEl = document.getElementById('gis-geom-summary');
    if (summaryEl) {
      const lines = [];
      if (polyN) lines.push(`Poligon (${polyN}): Total luas <strong>${formatArea(totalAreaM2)}</strong>`);
      if (lineN) lines.push(`Garis (${lineN}): Total panjang <strong>${formatLen(totalLenM)}</strong>`);
      if (ptN) lines.push(`Titik (${ptN}): Kolom <code>lon</code> &amp; <code>lat</code> ditambahkan`);
      summaryEl.innerHTML = `<div class="gis-note-ok">${lines.join('<br>')}</div>`;
    }

    openAttributeTable(fc, `Geometri: ${rec.title}`);
    showToast(`Perhitungan geometri selesai (${fc.features.length} fitur).`, 'ok');
  }

  // =========================================================================
  // 7. ATTRIBUTE QUERY
  // =========================================================================
  function populateQueryFields() {
    const rec = getRecordById(document.getElementById('gis-query-layer')?.value);
    const fieldSel = document.getElementById('gis-query-field');
    if (!fieldSel) return;
    fieldSel.innerHTML = '<option value="">-- Pilih field --</option>';
    if (!rec || !rec.isVector) return;
    const fc = getRecordGeoJSON(rec);
    const keys = new Set();
    (fc?.features || []).slice(0, 30).forEach(f => {
      Object.entries(f.properties || {}).forEach(([k, v]) => {
        if (typeof v !== 'object' || v === null) keys.add(k);
      });
    });
    Array.from(keys).forEach(k => {
      const o = document.createElement('option');
      o.value = k;
      o.textContent = k;
      fieldSel.appendChild(o);
    });
  }

  function runQueryTool() {
    const rec = getRecordById(document.getElementById('gis-query-layer')?.value);
    const field = document.getElementById('gis-query-field')?.value;
    const op = document.getElementById('gis-query-op')?.value || 'contains';
    const raw = (document.getElementById('gis-query-val')?.value || '').trim();
    if (!rec || !field) {
      showToast('Pilih layer dan field terlebih dahulu.', 'warn');
      return;
    }

    const fc = getRecordGeoJSON(rec);
    const numVal = Number(raw);
    const matched = (fc.features || []).filter(f => {
      const v = (f.properties || {})[field];
      if (op === 'contains') return String(v ?? '').toLowerCase().includes(raw.toLowerCase());
      if (raw !== '' && Number.isFinite(numVal) && typeof v === 'number') {
        return { '=': v === numVal, '!=': v !== numVal, '>': v > numVal, '>=': v >= numVal, '<': v < numVal, '<=': v <= numVal }[op];
      }
      const sv = String(v ?? '').toLowerCase();
      const rv = raw.toLowerCase();
      return { '=': sv === rv, '!=': sv !== rv, '>': sv > rv, '>=': sv >= rv, '<': sv < rv, '<=': sv <= rv }[op];
    });

    const saveBtn = document.getElementById('gis-btn-query-save');
    if (!matched.length) {
      lastQueryFc = null;
      if (saveBtn) saveBtn.disabled = true;
      showToast('Tidak ada fitur yang cocok dengan kriteria query.', 'warn');
      return;
    }

    lastQueryFc = { type: 'FeatureCollection', features: cloneFeatureCollection(matched) };
    lastQueryLabel = `Query: ${rec.shortTitle} (${field} ${op} ${raw})`;
    if (saveBtn) saveBtn.disabled = false;

    highlightGeoJSONOnMap(lastQueryFc, true);
    openAttributeTable(lastQueryFc, lastQueryLabel);
    showToast(`Query menemukan ${matched.length} fitur cocok.`, 'ok');
  }

  function highlightGeoJSONOnMap(fc, fit = true) {
    if (highlightLayer && map.hasLayer(highlightLayer)) map.removeLayer(highlightLayer);
    highlightLayer = L.geoJSON(fc, {
      pane: 'drawMeasurePane',
      style: { color: '#facc15', weight: 3.2, fillColor: '#facc15', fillOpacity: 0.25 },
      pointToLayer: (f, latlng) => L.circleMarker(latlng, {
        pane: 'drawMeasurePane',
        radius: 8,
        color: '#0f172a',
        weight: 2,
        fillColor: '#facc15',
        fillOpacity: 1
      })
    }).addTo(map);
    if (fit) {
      try {
        const b = highlightLayer.getBounds();
        if (b && b.isValid()) map.fitBounds(b, { padding: [55, 55], maxZoom: 15 });
      } catch (_) { /* ignore */ }
    }
  }

  // =========================================================================
  // 8. MULTI-FORMAT EXPORTER (GeoJSON, CSV+WKT, KML, KMZ, SHP.zip, GeoTIFF)
  // =========================================================================
  function geomToWkt(g) {
    if (!g) return '';
    const ringStr = r => `(${r.map(c => `${c[0]} ${c[1]}`).join(', ')})`;
    switch (g.type) {
      case 'Point': return `POINT (${g.coordinates[0]} ${g.coordinates[1]})`;
      case 'LineString': return `LINESTRING ${ringStr(g.coordinates)}`;
      case 'Polygon': return `POLYGON (${g.coordinates.map(ringStr).join(', ')})`;
      case 'MultiPolygon': return `MULTIPOLYGON (${g.coordinates.map(p => `(${p.map(ringStr).join(', ')})`).join(', ')})`;
      case 'MultiLineString': return `MULTILINESTRING (${g.coordinates.map(ringStr).join(', ')})`;
      case 'MultiPoint': return `MULTIPOINT (${g.coordinates.map(c => `(${c[0]} ${c[1]})`).join(', ')})`;
      default: return '';
    }
  }

  function geojsonToCsv(fc) {
    if (!global.Papa) throw new Error('Library PapaParse belum termuat.');
    const rows = (fc.features || []).map(f => {
      const row = {};
      for (const [k, v] of Object.entries(f.properties || {})) {
        if (v === null || v === undefined || typeof v !== 'object') row[k] = v;
      }
      if (f.geometry?.type === 'Point') {
        row.lon = f.geometry.coordinates[0];
        row.lat = f.geometry.coordinates[1];
      }
      row.wkt = geomToWkt(f.geometry);
      return row;
    });
    return global.Papa.unparse(rows);
  }

  function geomToKmlXml(g) {
    if (!g) return '';
    const coordsStr = arr => arr.map(c => `${c[0]},${c[1]},0`).join(' ');
    switch (g.type) {
      case 'Point':
        return `<Point><coordinates>${g.coordinates[0]},${g.coordinates[1]},0</coordinates></Point>`;
      case 'LineString':
        return `<LineString><coordinates>${coordsStr(g.coordinates)}</coordinates></LineString>`;
      case 'Polygon': {
        const outer = `<outerBoundaryIs><LinearRing><coordinates>${coordsStr(g.coordinates[0])}</coordinates></LinearRing></outerBoundaryIs>`;
        const inners = g.coordinates.slice(1).map(r => `<innerBoundaryIs><LinearRing><coordinates>${coordsStr(r)}</coordinates></LinearRing></innerBoundaryIs>`).join('');
        return `<Polygon>${outer}${inners}</Polygon>`;
      }
      case 'MultiPolygon':
        return `<MultiGeometry>${g.coordinates.map(p => geomToKmlXml({ type: 'Polygon', coordinates: p })).join('')}</MultiGeometry>`;
      case 'MultiLineString':
        return `<MultiGeometry>${g.coordinates.map(l => geomToKmlXml({ type: 'LineString', coordinates: l })).join('')}</MultiGeometry>`;
      case 'MultiPoint':
        return `<MultiGeometry>${g.coordinates.map(pt => geomToKmlXml({ type: 'Point', coordinates: pt })).join('')}</MultiGeometry>`;
      default:
        return '';
    }
  }

  function geojsonToKml(fc, docName) {
    const pms = (fc.features || []).map((f, idx) => {
      const props = f.properties || {};
      const name = props.name || props.point_uid || props.WADMKD || props.WADMKC || props.WADMKK || `Fitur_${idx + 1}`;
      const dataTags = Object.entries(props)
        .filter(([, v]) => v !== null && v !== undefined && typeof v !== 'object')
        .map(([k, v]) => `<Data name="${esc(k)}"><value>${esc(String(v))}</value></Data>`)
        .join('');
      return `<Placemark><name>${esc(name)}</name>${dataTags ? `<ExtendedData>${dataTags}</ExtendedData>` : ''}${geomToKmlXml(f.geometry)}</Placemark>`;
    }).join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${esc(docName)}</name>${pms}</Document></kml>`;
  }

  function base64ToBlob(b64, mime) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  async function exportVectorGeoJSON(fc, baseName, format) {
    if (!fc || !fc.features || !fc.features.length) {
      showToast('Tidak ada fitur untuk diekspor.', 'warn');
      return;
    }
    const cleanName = sanitizeFilename(baseName);
    if (format === 'geojson') {
      downloadBlob(JSON.stringify(fc, null, 2), `${cleanName}.geojson`, 'application/geo+json;charset=utf-8');
    } else if (format === 'csv') {
      downloadBlob(geojsonToCsv(fc), `${cleanName}.csv`, 'text/csv;charset=utf-8');
    } else if (format === 'kml') {
      downloadBlob(geojsonToKml(fc, cleanName), `${cleanName}.kml`, 'application/vnd.google-earth.kml+xml');
    } else if (format === 'kmz') {
      if (!global.JSZip) throw new Error('Library JSZip belum termuat.');
      const zip = new global.JSZip();
      zip.file(`${cleanName}.kml`, geojsonToKml(fc, cleanName));
      const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
      downloadBlob(blob, `${cleanName}.kmz`, 'application/vnd.google-earth.kmz');
    } else if (format === 'shp') {
      if (!global.shpwrite) throw new Error('Library shpwrite belum termuat.');
      // Flatten nested properties & ensure clean GeoJSON for DBF compatibility
      const flatFc = {
        type: 'FeatureCollection',
        features: fc.features.map(f => {
          const props = {};
          for (const [k, v] of Object.entries(f.properties || {})) {
            if (v !== null && v !== undefined && typeof v !== 'object') {
              props[k.slice(0, 10)] = typeof v === 'string' ? v.slice(0, 200) : v;
            }
          }
          return { type: 'Feature', geometry: f.geometry, properties: props };
        })
      };
      const out = await global.shpwrite.zip(flatFc, { outputType: 'blob', folder: cleanName });
      let blob;
      if (out instanceof Blob) blob = out;
      else if (typeof out === 'string') blob = base64ToBlob(out, 'application/zip');
      else if (out instanceof ArrayBuffer || out instanceof Uint8Array) blob = new Blob([out], { type: 'application/zip' });
      else throw new Error('Format output Shapefile tidak dikenali.');
      downloadBlob(blob, `${cleanName}_shp.zip`, 'application/zip');
    }
    showToast(`Ekspor ${format.toUpperCase()} berhasil diunduh.`, 'ok', 2800);
  }

  function updateExportFormatOptions() {
    const rec = getRecordById(document.getElementById('gis-export-layer')?.value);
    const fmtSel = document.getElementById('gis-export-format');
    if (!fmtSel) return;
    if (rec && rec.isRaster) {
      fmtSel.innerHTML = `
        <option value="tif">GeoTIFF (.tif — Georeferenced)</option>
        <option value="png">PNG Pratinjau (.png)</option>
        ${rec.statsCsv ? '<option value="stats_csv">Ringkasan Luas Bahaya (.csv)</option>' : ''}
      `;
    } else {
      fmtSel.innerHTML = `
        <option value="geojson">GeoJSON (.geojson)</option>
        <option value="shp">Shapefile (.zip — QGIS/ArcGIS)</option>
        <option value="csv">CSV + WKT (.csv — Excel)</option>
        <option value="kml">KML (.kml — Google Earth)</option>
        <option value="kmz">KMZ (.kmz — Google Earth Terkompresi)</option>
      `;
    }
  }

  async function runExportTool() {
    const rec = getRecordById(document.getElementById('gis-export-layer')?.value);
    const fmt = document.getElementById('gis-export-format')?.value || 'geojson';
    if (!rec) {
      showToast('Pilih layer yang akan diekspor.', 'warn');
      return;
    }
    setBusy(true, `Menyiapkan ekspor ${fmt.toUpperCase()}...`);
    try {
      if (rec.isRaster) {
        if (fmt === 'tif' && rec.fileBlob) {
          downloadBlob(rec.fileBlob, `${rec.shortTitle}.tif`, 'image/tiff');
        } else if (fmt === 'png' && rec.previewUrl) {
          const resp = await fetch(rec.previewUrl);
          downloadBlob(await resp.blob(), `${rec.shortTitle}.png`, 'image/png');
        } else if (fmt === 'stats_csv' && rec.statsCsv) {
          downloadBlob(rec.statsCsv, `${rec.shortTitle}_ringkasan.csv`, 'text/csv;charset=utf-8');
        } else {
          throw new Error('Format tidak tersedia untuk layer raster ini.');
        }
        showToast('Ekspor raster berhasil diunduh.', 'ok', 2800);
      } else {
        await exportVectorGeoJSON(getRecordGeoJSON(rec), rec.shortTitle, fmt);
      }
    } catch (err) {
      console.error('[GIS Export]', err);
      showToast(`Ekspor gagal: ${err.message}`, 'err', 5000);
    } finally {
      setBusy(false);
    }
  }

  // =========================================================================
  // Responsive Attribute Table Bottom Sheet (Modern Web Guidance Pattern)
  // =========================================================================
  function openAttributeTable(fc, title) {
    const panel = document.getElementById('gis-attr-panel');
    const caption = document.getElementById('gis-attr-caption');
    const titleEl = document.getElementById('gis-attr-title-text');
    const countEl = document.getElementById('gis-attr-count');
    const thead = document.getElementById('gis-attr-thead');
    const tbody = document.getElementById('gis-attr-tbody');
    if (!panel || !thead || !tbody) return;

    currentAttrFc = fc;
    currentAttrTitle = title;
    const feats = fc?.features || [];
    if (caption) caption.textContent = title;
    if (titleEl) titleEl.textContent = title;
    if (countEl) countEl.textContent = `${feats.length} fitur`;

    const colsSet = new Set();
    feats.slice(0, 50).forEach(f => {
      Object.entries(f.properties || {}).forEach(([k, v]) => {
        if (v === null || v === undefined || typeof v !== 'object') colsSet.add(k);
      });
    });
    const cols = Array.from(colsSet).slice(0, 14);

    thead.innerHTML = `<tr><th scope="col">#</th>${cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr>`;
    tbody.innerHTML = '';

    const limit = Math.min(feats.length, 300);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < limit; i++) {
      const f = feats[i];
      const tr = document.createElement('tr');
      tr.title = 'Klik baris untuk sorot & zoom ke fitur di peta';
      const cells = cols.map(c => {
        const val = (f.properties || {})[c];
        return `<td>${esc(val === null || val === undefined ? '-' : String(val))}</td>`;
      }).join('');
      tr.innerHTML = `<th scope="row">${i + 1}</th>${cells}`;
      tr.addEventListener('click', () => {
        tbody.querySelectorAll('tr.is-selected').forEach(r => r.classList.remove('is-selected'));
        tr.classList.add('is-selected');
        highlightGeoJSONOnMap({ type: 'FeatureCollection', features: [f] }, true);
      });
      frag.appendChild(tr);
    }
    if (feats.length > limit) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td colspan="${cols.length + 1}" style="text-align:center;color:#94a3b8;font-style:italic;">Menampilkan ${limit} dari ${feats.length} fitur pertama. Gunakan Ekspor untuk mengunduh semua data.</td>`;
      frag.appendChild(tr);
    }
    tbody.appendChild(frag);
    panel.hidden = false;
  }

  function closeAttributeTable() {
    const panel = document.getElementById('gis-attr-panel');
    if (panel) panel.hidden = true;
    if (highlightLayer && map.hasLayer(highlightLayer)) map.removeLayer(highlightLayer);
  }

  // =========================================================================
  // Workbench Tab Switching & Lifecycle
  // =========================================================================
  function selectTab(tabKey) {
    activeTab = tabKey;
    const tabs = document.querySelectorAll('#gis-tablist [role="tab"]');
    tabs.forEach(tab => {
      const sel = tab.dataset.gisTab === tabKey;
      tab.setAttribute('aria-selected', sel ? 'true' : 'false');
      tab.setAttribute('tabindex', sel ? '0' : '-1');
      if (sel) tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    document.querySelectorAll('.gis-tabpanel').forEach(panel => {
      panel.hidden = panel.dataset.gisPanel !== tabKey;
    });

    // Cleanly pause conflicting interactive modes when leaving their tab
    if (tabKey !== 'identify' && identifyActive) setIdentifyMode(false);
    if (tabKey !== 'measure' && (drawMode === 'measure-line' || drawMode === 'measure-area')) stopDrawingMode(false);
    if (tabKey !== 'clip' && drawMode === 'clip-poly') stopDrawingMode(true);
  }

  function setWorkbenchOpen(open) {
    const wb = document.getElementById('gis-workbench');
    const btn = document.getElementById('btn-toggle-gis');
    if (!wb) return;
    wb.hidden = !open;
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.classList.toggle('is-active-tool', open);
    }
    if (open) {
      // Auto-collapse right photo drawer so both right-hand panels never collide
      const drawer = document.getElementById('side-drawer');
      const main = document.getElementById('app-main');
      const drawerBtn = document.getElementById('btn-toggle-drawer');
      if (drawer && !drawer.classList.contains('collapsed')) {
        drawer.classList.add('collapsed');
        main?.classList.add('drawer-collapsed');
        drawerBtn?.setAttribute('aria-expanded', 'false');
        setTimeout(() => map.invalidateSize(), 320);
      }
      refreshAllLayerUI();
    } else {
      setIdentifyMode(false);
      stopDrawingMode(false);
    }
  }

  // =========================================================================
  // Initialization & Event Wiring
  // =========================================================================
  function init(context) {
    ctx = context;
    map = context.map;

    // Dedicated cartographic panes for GIS tools
    map.createPane('customRasterPane');
    map.getPane('customRasterPane').style.zIndex = 380;
    map.getPane('customRasterPane').style.pointerEvents = 'none';

    map.createPane('customVectorPane');
    map.getPane('customVectorPane').style.zIndex = 460;

    map.createPane('drawMeasurePane');
    map.getPane('drawMeasurePane').style.zIndex = 650;

    drawLayerGroup = L.layerGroup().addTo(map);
    measureLayerGroup = L.layerGroup().addTo(map);
    clipPreviewLayerGroup = L.layerGroup().addTo(map);

    // Live cursor coordinates display
    const coordEl = document.getElementById('gis-live-coords');
    map.on('mousemove', (e) => {
      if (coordEl) {
        coordEl.textContent = `${e.latlng.lat.toFixed(5)}, ${e.latlng.lng.toFixed(5)}`;
      }
      if (drawMode && drawPoints.length > 0) {
        redrawSketch(e.latlng);
      }
    });

    // Map click & dblclick handlers for Identify, Measure, and Draw Clip Polygon
    map.on('click', (e) => {
      if (drawMode) {
        drawPoints.push(e.latlng);
        redrawSketch();
        return;
      }
      if (identifyActive) {
        runIdentifyAt(e.latlng);
      }
    });

    map.on('dblclick', (e) => {
      if (!drawMode) return;
      L.DomEvent.stopPropagation(e);
      if (drawPoints.length > 1) {
        // Remove duplicate vertex from the second click of dblclick
        const last = drawPoints[drawPoints.length - 1];
        const prev = drawPoints[drawPoints.length - 2];
        if (Math.abs(last.lat - prev.lat) < 1e-7 && Math.abs(last.lng - prev.lng) < 1e-7) {
          drawPoints.pop();
        }
      }
      if (drawMode === 'clip-poly') finalizeClipPolygon();
      else finalizeMeasure();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (drawMode) {
          stopDrawingMode(false);
          showToast('Mode gambar dibatalkan.', 'info', 2000);
        } else if (identifyActive) {
          setIdentifyMode(false);
        }
      }
    });

    // Header toggle & workbench close buttons
    document.getElementById('btn-toggle-gis')?.addEventListener('click', () => {
      const wb = document.getElementById('gis-workbench');
      setWorkbenchOpen(wb ? wb.hidden : true);
    });
    document.getElementById('gis-btn-close-wb')?.addEventListener('click', () => setWorkbenchOpen(false));

    // Auto-close GIS workbench when user opens Galeri Foto drawer
    document.getElementById('btn-toggle-drawer')?.addEventListener('click', () => {
      const wb = document.getElementById('gis-workbench');
      if (wb && !wb.hidden) setWorkbenchOpen(false);
    });

    // Accessible Tabs (click + Left/Right keyboard arrows)
    const tablist = document.getElementById('gis-tablist');
    if (tablist) {
      const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => selectTab(tab.dataset.gisTab));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
            next.focus();
            selectTab(next.dataset.gisTab);
          }
        });
      });
    }

    // 1. Upload Drag & Drop + Input
    const fileInput = document.getElementById('gis-file-input');
    const dropZone = document.getElementById('gis-dropzone');
    document.getElementById('gis-btn-browse')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', () => {
      handleUploadedFiles(fileInput.files);
      fileInput.value = '';
    });
    if (dropZone) {
      ['dragenter', 'dragover'].forEach(ev => dropZone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropZone.classList.add('is-drag');
      }));
      ['dragleave', 'drop'].forEach(ev => dropZone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropZone.classList.remove('is-drag');
      }));
      dropZone.addEventListener('drop', (e) => handleUploadedFiles(e.dataTransfer?.files));
    }

    // 2. Identify toggle
    document.getElementById('gis-btn-identify-toggle')?.addEventListener('click', () => {
      setIdentifyMode(!identifyActive);
    });

    // 3. Measure buttons
    document.getElementById('gis-btn-measure-line')?.addEventListener('click', () => {
      startDrawingMode('measure-line');
      showToast('Klik peta untuk mengukur jarak; klik dua kali atau tekan Selesai.', 'info', 3000);
    });
    document.getElementById('gis-btn-measure-area')?.addEventListener('click', () => {
      startDrawingMode('measure-area');
      showToast('Klik minimal 3 titik di peta untuk mengukur luas.', 'info', 3000);
    });
    document.getElementById('gis-btn-measure-undo')?.addEventListener('click', () => {
      if (drawPoints.length > 0) {
        drawPoints.pop();
        redrawSketch();
      }
    });
    document.getElementById('gis-btn-measure-finish')?.addEventListener('click', finalizeMeasure);
    document.getElementById('gis-btn-measure-clear')?.addEventListener('click', () => {
      stopDrawingMode(false);
      measureLayerGroup.clearLayers();
      const out = document.getElementById('gis-measure-output');
      if (out) out.textContent = 'Hasil pengukuran dibersihkan.';
    });

    // 4. Clip controls
    document.querySelectorAll('input[name="gis-clip-mask-mode"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        const mode = e.target.value;
        document.getElementById('gis-clip-mode-draw').hidden = mode !== 'draw';
        document.getElementById('gis-clip-mode-admin').hidden = mode !== 'admin';
        document.getElementById('gis-clip-mode-layer').hidden = mode !== 'layer';
        if (mode !== 'draw' && drawMode === 'clip-poly') stopDrawingMode(false);
      });
    });
    document.getElementById('gis-btn-clip-start-draw')?.addEventListener('click', () => {
      startDrawingMode('clip-poly');
      showToast('Klik peta untuk menggambar poligon pemotong.', 'info', 3000);
    });
    document.getElementById('gis-btn-clip-undo-draw')?.addEventListener('click', () => {
      if (drawMode === 'clip-poly' && drawPoints.length > 0) {
        drawPoints.pop();
        redrawSketch();
      }
    });
    document.getElementById('gis-btn-clip-finish-draw')?.addEventListener('click', finalizeClipPolygon);
    document.getElementById('gis-btn-clip-clear-draw')?.addEventListener('click', () => {
      clipDrawnFeature = null;
      clipPreviewLayerGroup.clearLayers();
      stopDrawingMode(false);
      const box = document.getElementById('gis-clip-result-box');
      if (box) box.innerHTML = '';
    });
    document.getElementById('gis-clip-admin-tier')?.addEventListener('change', populateAdminMaskUnits);
    document.getElementById('gis-clip-admin-search')?.addEventListener('input', populateAdminMaskUnits);
    document.getElementById('gis-btn-run-clip')?.addEventListener('click', runClipTool);

    // 5. Overlay button
    document.getElementById('gis-btn-run-overlay')?.addEventListener('click', runOverlayTool);

    // 6. Geometry button
    document.getElementById('gis-btn-run-geom')?.addEventListener('click', runGeometryTool);

    // 7. Query controls
    document.getElementById('gis-query-layer')?.addEventListener('change', populateQueryFields);
    document.getElementById('gis-btn-run-query')?.addEventListener('click', runQueryTool);
    document.getElementById('gis-btn-query-save')?.addEventListener('click', () => {
      if (!lastQueryFc) return;
      addCustomVectorLayer(lastQueryLabel, cloneFeatureCollection(lastQueryFc), { kind: 'result', color: '#38bdf8' });
      showToast('Hasil query disimpan sebagai layer baru.', 'ok');
    });

    // 8. Export controls
    document.getElementById('gis-export-layer')?.addEventListener('change', updateExportFormatOptions);
    document.getElementById('gis-btn-run-export')?.addEventListener('click', runExportTool);

    // Attribute table controls
    document.getElementById('gis-attr-close')?.addEventListener('click', closeAttributeTable);
    document.getElementById('gis-attr-export-csv')?.addEventListener('click', () => {
      if (currentAttrFc) exportVectorGeoJSON(currentAttrFc, currentAttrTitle, 'csv');
    });
    document.getElementById('gis-attr-export-gj')?.addEventListener('click', () => {
      if (currentAttrFc) exportVectorGeoJSON(currentAttrFc, currentAttrTitle, 'geojson');
    });

    populateAdminMaskUnits();
    refreshAllLayerUI();
    selectTab('upload');
  }

  global.SumbarGISTools = {
    init,
    setWorkbenchOpen,
    selectTab,
    refreshAllLayerUI,
    showToast
  };
})(window);
