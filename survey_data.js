const SURVEY_GEOJSON = {
  "type": "FeatureCollection",
  "metadata": {
    "project": "Pemetaan Bahaya Banjir Provinsi Sumatera Barat",
    "source_dir": "data/qfield_survey_clean",
    "crs": "EPSG:4326",
    "generated_utc": "2026-12-08T10:27:44Z",
    "total_points": 324,
    "flooded_points": 324,
    "excluded_dry_points": 35,
    "with_photos": 296,
    "total_photo_files": 323,
    "missing_photo_files": 14,
    "kab_kota_count": 16,
    "categories": [
      {
        "key": "Galodo / Ekstrem",
        "label": "Galodo / Bandang Ekstrem",
        "short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "description": "Banjir bandang / lahar dingin ekstrem (extent-only, > 3-20 m)",
        "count": 10
      },
      {
        "key": "Tinggi (> 150 cm)",
        "label": "Tinggi (> 150 cm)",
        "short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "description": "Kelas Bahaya Tinggi Perka BNPB 02/2012 (kedalaman > 1.50 m)",
        "count": 38
      },
      {
        "key": "Sedang (76-150 cm)",
        "label": "Sedang (76 - 150 cm)",
        "short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "description": "Kelas Bahaya Sedang Perka BNPB 02/2012 (0.76 - 1.50 m)",
        "count": 84
      },
      {
        "key": "Rendah (< 76 cm)",
        "label": "Rendah (< 76 cm)",
        "short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "description": "Kelas Bahaya Rendah Perka BNPB 02/2012 (< 0.76 m)",
        "count": 159
      },
      {
        "key": "Banjir (Kedalaman N/A)",
        "label": "Banjir (Kedalaman N/A)",
        "short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "description": "Lokasi terkonfirmasi banjir, kedalaman tidak tercatat",
        "count": 33
      }
    ],
    "kab_kota_list": [
      {
        "name": "Agam",
        "count": 43
      },
      {
        "name": "Padang Pariaman",
        "count": 38
      },
      {
        "name": "Lima Puluh Kota",
        "count": 35
      },
      {
        "name": "Pasaman Barat",
        "count": 33
      },
      {
        "name": "Tanah Datar",
        "count": 29
      },
      {
        "name": "Pasaman",
        "count": 25
      },
      {
        "name": "Solok Selatan",
        "count": 25
      },
      {
        "name": "Solok",
        "count": 23
      },
      {
        "name": "Pesisir Selatan",
        "count": 18
      },
      {
        "name": "Kepulauan Mentawai",
        "count": 14
      },
      {
        "name": "Kota Padang",
        "count": 11
      },
      {
        "name": "Kota Payakumbuh",
        "count": 8
      },
      {
        "name": "Kota Bukittinggi",
        "count": 7
      },
      {
        "name": "Kota Solok",
        "count": 6
      },
      {
        "name": "Kota Padang Panjang",
        "count": 5
      },
      {
        "name": "Kota Pariaman",
        "count": 4
      }
    ],
    "flow_sources": [
      {
        "name": "Luapan Air Sungai (Fluvial)",
        "count": 227
      },
      {
        "name": "Bandang (Flash)",
        "count": 53
      },
      {
        "name": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "count": 27
      },
      {
        "name": "Air Laut (Coastal)",
        "count": 12
      },
      {
        "name": "Tidak Tercatat",
        "count": 5
      }
    ]
  },
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.970857,
          -0.165169
        ]
      },
      "properties": {
        "fid": 1,
        "point_uid": "SB-AGM-001",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Bawan",
        "is_flooded": true,
        "water_depth_cm": 90.0,
        "depth_label": "90 cm (0.90 m)",
        "flood_duration_hrs": 120.0,
        "duration_label": "120 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Hutan",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901111933756.jpg",
            "filename": "flood-hwm-survey_20260901111933756.jpg",
            "original_filename": "flood-hwm-survey_20260901111933756.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901111933756.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901111933756.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.970857,
        "lat": -0.165169
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.98074,
          -0.165997
        ]
      },
      "properties": {
        "fid": 2,
        "point_uid": "SB-AGM-002",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Bawan",
        "is_flooded": true,
        "water_depth_cm": 105.0,
        "depth_label": "105 cm (1.05 m)",
        "flood_duration_hrs": 120.0,
        "duration_label": "120 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Hutan",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901113612745.jpg",
            "filename": "flood-hwm-survey_20260901113612745.jpg",
            "original_filename": "flood-hwm-survey_20260901113612745.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901113612745.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901113612745.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.98074,
        "lat": -0.165997
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.980228,
          -0.167682
        ]
      },
      "properties": {
        "fid": 3,
        "point_uid": "SB-AGM-003",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Bawan",
        "is_flooded": true,
        "water_depth_cm": 187.0,
        "depth_label": "187 cm (1.87 m)",
        "flood_duration_hrs": 120.0,
        "duration_label": "120 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Hutan",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901114448403.jpg",
            "filename": "flood-hwm-survey_20260901114448403.jpg",
            "original_filename": "flood-hwm-survey_20260901114448403.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901114448403.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901114448403.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.980228,
        "lat": -0.167682
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.957598,
          -0.171168
        ]
      },
      "properties": {
        "fid": 4,
        "point_uid": "SB-AGM-004",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Bawan",
        "is_flooded": true,
        "water_depth_cm": 69.0,
        "depth_label": "69 cm (0.69 m)",
        "flood_duration_hrs": 120.0,
        "duration_label": "120 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Hutan",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901121145998.jpg",
            "filename": "flood-hwm-survey_20260901121145998.jpg",
            "original_filename": "flood-hwm-survey_20260901121145998.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901121145998.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901121145998.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.957598,
        "lat": -0.171168
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.958465,
          -0.17199
        ]
      },
      "properties": {
        "fid": 5,
        "point_uid": "SB-AGM-005",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Bawan",
        "is_flooded": true,
        "water_depth_cm": 97.0,
        "depth_label": "97 cm (0.97 m)",
        "flood_duration_hrs": 96.0,
        "duration_label": "96 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Hutan",
        "event_date": "2025-11-28",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901121830302.jpg",
            "filename": "flood-hwm-survey_20260901121830302.jpg",
            "original_filename": "flood-hwm-survey_20260901121830302.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901121830302.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901121830302.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.958465,
        "lat": -0.17199
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.010968,
          -0.148322
        ]
      },
      "properties": {
        "fid": 6,
        "point_uid": "SB-AGM-006",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palembayan",
        "desa_kel": "Salareh Aia",
        "is_flooded": true,
        "water_depth_cm": 183.0,
        "depth_label": "183 cm (1.83 m)",
        "flood_duration_hrs": 120.0,
        "duration_label": "120 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Hutan",
        "event_date": "2025-11-28",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901125113146.jpg",
            "filename": "flood-hwm-survey_20260901125113146.jpg",
            "original_filename": "flood-hwm-survey_20260901125113146.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901125113146.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901125113146.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.010968,
        "lat": -0.148322
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.032194,
          -0.222064
        ]
      },
      "properties": {
        "fid": 7,
        "point_uid": "SB-AGM-007",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Sitanang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-30",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901143029913.jpg",
            "filename": "flood-hwm-survey_20260901143029913.jpg",
            "original_filename": "flood-hwm-survey_20260901143029913.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901143029913.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901143029913.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.032194,
        "lat": -0.222064
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.026798,
          -0.217867
        ]
      },
      "properties": {
        "fid": 8,
        "point_uid": "SB-AGM-008",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Sitanang",
        "is_flooded": true,
        "water_depth_cm": 140.0,
        "depth_label": "140 cm (1.40 m)",
        "flood_duration_hrs": 96.0,
        "duration_label": "96 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-30",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901144915913.jpg",
            "filename": "flood-hwm-survey_20260901144915913.jpg",
            "original_filename": "flood-hwm-survey_20260901144915913.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901144915913.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901144915913.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.026798,
        "lat": -0.217867
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.02226,
          -0.209723
        ]
      },
      "properties": {
        "fid": 9,
        "point_uid": "SB-AGM-009",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Bawan",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 96.0,
        "duration_label": "96 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-30",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260901150510102.jpg",
            "filename": "flood-hwm-survey_20260901150510102.jpg",
            "original_filename": "flood-hwm-survey_20260901150510102.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260901150510102.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260901150510102.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.02226,
        "lat": -0.209723
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.236003,
          -0.336039
        ]
      },
      "properties": {
        "fid": 10,
        "point_uid": "SB-AGM-010",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Sungai Batang",
        "is_flooded": true,
        "water_depth_cm": 1000.0,
        "depth_label": "1000 cm (10.00 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Puing tersangkut di pagar/pohon",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902103938255.jpg",
            "filename": "flood-hwm-survey_20260902103938255.jpg",
            "original_filename": "flood-hwm-survey_20260902103938255.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902103938255.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902103938255.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.236003,
        "lat": -0.336039
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.232037,
          -0.340046
        ]
      },
      "properties": {
        "fid": 11,
        "point_uid": "SB-AGM-011",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Sungai Batang",
        "is_flooded": true,
        "water_depth_cm": 180.0,
        "depth_label": "180 cm (1.80 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902105303537.jpg",
            "filename": "flood-hwm-survey_20260902105303537.jpg",
            "original_filename": "flood-hwm-survey_20260902105303537.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902105303537.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902105303537.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.232037,
        "lat": -0.340046
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.231723,
          -0.341069
        ]
      },
      "properties": {
        "fid": 12,
        "point_uid": "SB-AGM-012",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Sungai Batang",
        "is_flooded": true,
        "water_depth_cm": 190.0,
        "depth_label": "190 cm (1.90 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902110121758.jpg",
            "filename": "flood-hwm-survey_20260902110121758.jpg",
            "original_filename": "flood-hwm-survey_20260902110121758.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902110121758.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902110121758.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.231723,
        "lat": -0.341069
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.226893,
          -0.336632
        ]
      },
      "properties": {
        "fid": 13,
        "point_uid": "SB-AGM-013",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Sungai Batang",
        "is_flooded": true,
        "water_depth_cm": 235.0,
        "depth_label": "235 cm (2.35 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902112118458.jpg",
            "filename": "flood-hwm-survey_20260902112118458.jpg",
            "original_filename": "flood-hwm-survey_20260902112118458.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902112118458.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902112118458.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.226893,
        "lat": -0.336632
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.207902,
          -0.254648
        ]
      },
      "properties": {
        "fid": 14,
        "point_uid": "SB-AGM-014",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Bayua",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-14",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902150132699.jpg",
            "filename": "flood-hwm-survey_20260902150132699.jpg",
            "original_filename": "flood-hwm-survey_20260902150132699.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902150132699.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902150132699.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.207902,
        "lat": -0.254648
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.212687,
          -0.248115
        ]
      },
      "properties": {
        "fid": 15,
        "point_uid": "SB-AGM-015",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Bayua",
        "is_flooded": true,
        "water_depth_cm": 90.0,
        "depth_label": "90 cm (0.90 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902151401664.jpg",
            "filename": "flood-hwm-survey_20260902151401664.jpg",
            "original_filename": "flood-hwm-survey_20260902151401664.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902151401664.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902151401664.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.212687,
        "lat": -0.248115
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.219569,
          -0.254563
        ]
      },
      "properties": {
        "fid": 16,
        "point_uid": "SB-AGM-016",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Bayua",
        "is_flooded": true,
        "water_depth_cm": 220.0,
        "depth_label": "220 cm (2.20 m)",
        "flood_duration_hrs": 120.0,
        "duration_label": "120 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902153502065.jpg",
            "filename": "flood-hwm-survey_20260902153502065.jpg",
            "original_filename": "flood-hwm-survey_20260902153502065.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902153502065.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902153502065.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.219569,
        "lat": -0.254563
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.215919,
          -0.257806
        ]
      },
      "properties": {
        "fid": 17,
        "point_uid": "SB-AGM-017",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Bayua",
        "is_flooded": true,
        "water_depth_cm": 130.0,
        "depth_label": "130 cm (1.30 m)",
        "flood_duration_hrs": 96.0,
        "duration_label": "96 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902154900801.jpg",
            "filename": "flood-hwm-survey_20260902154900801.jpg",
            "original_filename": "flood-hwm-survey_20260902154900801.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902154900801.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902154900801.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.215919,
        "lat": -0.257806
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.169243,
          -0.242871
        ]
      },
      "properties": {
        "fid": 18,
        "point_uid": "SB-AGM-018",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Koto Kaciak",
        "is_flooded": true,
        "water_depth_cm": 69.0,
        "depth_label": "69 cm (0.69 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-27",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902162534672.jpg",
            "filename": "flood-hwm-survey_20260902162534672.jpg",
            "original_filename": "flood-hwm-survey_20260902162534672.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902162534672.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902162534672.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.169243,
        "lat": -0.242871
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.174887,
          -0.249021
        ]
      },
      "properties": {
        "fid": 19,
        "point_uid": "SB-AGM-019",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Koto Kaciak",
        "is_flooded": true,
        "water_depth_cm": 62.0,
        "depth_label": "62 cm (0.62 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-24",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902163913304.jpg",
            "filename": "flood-hwm-survey_20260902163913304.jpg",
            "original_filename": "flood-hwm-survey_20260902163913304.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902163913304.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902163913304.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.174887,
        "lat": -0.249021
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.22566,
          -0.298249
        ]
      },
      "properties": {
        "fid": 20,
        "point_uid": "SB-AGM-020",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Maninjau",
        "is_flooded": true,
        "water_depth_cm": 129.0,
        "depth_label": "129 cm (1.29 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Sekretaris Camat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902170343178.jpg",
            "filename": "flood-hwm-survey_20260902170343178.jpg",
            "original_filename": "flood-hwm-survey_20260902170343178.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902170343178.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902170343178.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.22566,
        "lat": -0.298249
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.224906,
          -0.323024
        ]
      },
      "properties": {
        "fid": 21,
        "point_uid": "SB-AGM-021",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Maninjau",
        "is_flooded": true,
        "water_depth_cm": 108.0,
        "depth_label": "108 cm (1.08 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Sekretaris Camat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902171602400.jpg",
            "filename": "flood-hwm-survey_20260902171602400.jpg",
            "original_filename": "flood-hwm-survey_20260902171602400.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902171602400.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902171602400.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.224906,
        "lat": -0.323024
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.224912,
          -0.305245
        ]
      },
      "properties": {
        "fid": 22,
        "point_uid": "SB-AGM-022",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Raya",
        "desa_kel": "Maninjau",
        "is_flooded": true,
        "water_depth_cm": 130.0,
        "depth_label": "130 cm (1.30 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Sekretaris Camat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260902173057339.jpg",
            "filename": "flood-hwm-survey_20260902173057339.jpg",
            "original_filename": "flood-hwm-survey_20260902173057339.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260902173057339.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260902173057339.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.224912,
        "lat": -0.305245
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.824719,
          -0.29266
        ]
      },
      "properties": {
        "fid": 23,
        "point_uid": "SB-AGM-023",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Mutiara",
        "desa_kel": "Tiku Limo Jorong",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-23",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260904103630147.jpg",
            "filename": "flood-hwm-survey_20260904103630147.jpg",
            "original_filename": "flood-hwm-survey_20260904103630147.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260904103630147.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260904103630147.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.824719,
        "lat": -0.29266
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.799896,
          -0.221917
        ]
      },
      "properties": {
        "fid": 24,
        "point_uid": "SB-AGM-024",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Mutiara",
        "desa_kel": "Tiku Limo Jorong",
        "is_flooded": true,
        "water_depth_cm": 42.0,
        "depth_label": "42 cm (0.42 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260904110508041.jpg",
            "filename": "flood-hwm-survey_20260904110508041.jpg",
            "original_filename": "flood-hwm-survey_20260904110508041.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260904110508041.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260904110508041.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.799896,
        "lat": -0.221917
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.800064,
          -0.221821
        ]
      },
      "properties": {
        "fid": 25,
        "point_uid": "SB-AGM-025",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Mutiara",
        "desa_kel": "Tiku Limo Jorong",
        "is_flooded": true,
        "water_depth_cm": 51.0,
        "depth_label": "51 cm (0.51 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260904110851527.jpg",
            "filename": "flood-hwm-survey_20260904110851527.jpg",
            "original_filename": "flood-hwm-survey_20260904110851527.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260904110851527.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260904110851527.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.800064,
        "lat": -0.221821
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.800253,
          -0.219575
        ]
      },
      "properties": {
        "fid": 26,
        "point_uid": "SB-AGM-026",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Mutiara",
        "desa_kel": "Tiku Limo Jorong",
        "is_flooded": true,
        "water_depth_cm": 130.0,
        "depth_label": "130 cm (1.30 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-23",
        "interviewee_role": "Ketua Adat atau Tokoh Masyarakat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260904112601677.jpg",
            "filename": "flood-hwm-survey_20260904112601677.jpg",
            "original_filename": "flood-hwm-survey_20260904112601677.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260904112601677.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260904112601677.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.800253,
        "lat": -0.219575
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.788773,
          -0.19879
        ]
      },
      "properties": {
        "fid": 27,
        "point_uid": "SB-AGM-027",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Tanjung Mutiara",
        "desa_kel": "Tiku Limo Jorong",
        "is_flooded": true,
        "water_depth_cm": 60.0,
        "depth_label": "60 cm (0.60 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2025-11-23",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260904114330485.jpg",
            "filename": "flood-hwm-survey_20260904114330485.jpg",
            "original_filename": "flood-hwm-survey_20260904114330485.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260904114330485.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260904114330485.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.788773,
        "lat": -0.19879
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.915432,
          -0.224599
        ]
      },
      "properties": {
        "fid": 28,
        "point_uid": "SB-AGM-028",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Bawan",
        "is_flooded": true,
        "water_depth_cm": 66.0,
        "depth_label": "66 cm (0.66 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-22",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260904144011489.jpg",
            "filename": "flood-hwm-survey_20260904144011489.jpg",
            "original_filename": "flood-hwm-survey_20260904144011489.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260904144011489.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260904144011489.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.915432,
        "lat": -0.224599
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.914746,
          -0.225727
        ]
      },
      "properties": {
        "fid": 29,
        "point_uid": "SB-AGM-029",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Ampek Nagari",
        "desa_kel": "Bawan",
        "is_flooded": true,
        "water_depth_cm": 56.0,
        "depth_label": "56 cm (0.56 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-22",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260904145129813.jpg",
            "filename": "flood-hwm-survey_20260904145129813.jpg",
            "original_filename": "flood-hwm-survey_20260904145129813.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260904145129813.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260904145129813.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.914746,
        "lat": -0.225727
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.089639,
          -0.119476
        ]
      },
      "properties": {
        "fid": 30,
        "point_uid": "SB-AGM-030",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palembayan",
        "desa_kel": "Salareh Aia",
        "is_flooded": true,
        "water_depth_cm": 500.0,
        "depth_label": "500 cm (5.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260911144411536.jpg",
            "filename": "flood-hwm-survey_20260911144411536.jpg",
            "original_filename": "flood-hwm-survey_20260911144411536.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260911144411536.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260911144411536.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.089639,
        "lat": -0.119476
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.088506,
          -0.118056
        ]
      },
      "properties": {
        "fid": 31,
        "point_uid": "SB-AGM-031",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palembayan",
        "desa_kel": "Salareh Aia",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260911150048531.jpg",
            "filename": "flood-hwm-survey_20260911150048531.jpg",
            "original_filename": "flood-hwm-survey_20260911150048531.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260911150048531.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260911150048531.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.088506,
        "lat": -0.118056
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.088215,
          -0.117956
        ]
      },
      "properties": {
        "fid": 32,
        "point_uid": "SB-AGM-032",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palembayan",
        "desa_kel": "Salareh Aia",
        "is_flooded": true,
        "water_depth_cm": 170.0,
        "depth_label": "170 cm (1.70 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260911150405842.jpg",
            "filename": "flood-hwm-survey_20260911150405842.jpg",
            "original_filename": "flood-hwm-survey_20260911150405842.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260911150405842.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260911150405842.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.088215,
        "lat": -0.117956
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.114141,
          -0.136948
        ]
      },
      "properties": {
        "fid": 33,
        "point_uid": "SB-AGM-033",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palembayan",
        "desa_kel": "Salareh Aia",
        "is_flooded": true,
        "water_depth_cm": 500.0,
        "depth_label": "500 cm (5.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260911152347245.jpg",
            "filename": "flood-hwm-survey_20260911152347245.jpg",
            "original_filename": "flood-hwm-survey_20260911152347245.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260911152347245.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260911152347245.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.114141,
        "lat": -0.136948
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.123182,
          -0.155294
        ]
      },
      "properties": {
        "fid": 34,
        "point_uid": "SB-AGM-034",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palembayan",
        "desa_kel": "Salareh Aia",
        "is_flooded": true,
        "water_depth_cm": 2000.0,
        "depth_label": "2000 cm (20.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-27",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260911154103571.jpg",
            "filename": "flood-hwm-survey_20260911154103571.jpg",
            "original_filename": "flood-hwm-survey_20260911154103571.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260911154103571.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260911154103571.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.123182,
        "lat": -0.155294
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.317228,
          -0.332228
        ]
      },
      "properties": {
        "fid": 35,
        "point_uid": "SB-AGM-035",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Iv Koto",
        "desa_kel": "Balingka",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-28",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260912115334111.jpg",
            "filename": "flood-hwm-survey_20260912115334111.jpg",
            "original_filename": "flood-hwm-survey_20260912115334111.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260912115334111.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260912115334111.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.317228,
        "lat": -0.332228
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.31729,
          -0.332187
        ]
      },
      "properties": {
        "fid": 36,
        "point_uid": "SB-AGM-036",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Iv Koto",
        "desa_kel": "Balingka",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-28",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260912120005411.jpg",
            "filename": "flood-hwm-survey_20260912120005411.jpg",
            "original_filename": "flood-hwm-survey_20260912120005411.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260912120005411.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260912120005411.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.31729,
        "lat": -0.332187
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.297297,
          -0.298675
        ]
      },
      "properties": {
        "fid": 37,
        "point_uid": "SB-AGM-037",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Matur",
        "desa_kel": "Panta Pauah",
        "is_flooded": true,
        "water_depth_cm": 2000.0,
        "depth_label": "2000 cm (20.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2025-11-28",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260912123022496.jpg",
            "filename": "flood-hwm-survey_20260912123022496.jpg",
            "original_filename": "flood-hwm-survey_20260912123022496.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260912123022496.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260912123022496.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.297297,
        "lat": -0.298675
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.366053,
          -0.317082
        ]
      },
      "properties": {
        "fid": 38,
        "point_uid": "SB-AGM-038",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "IV Koto",
        "desa_kel": "Guguak Tabek Sarojo",
        "is_flooded": true,
        "water_depth_cm": 2000.0,
        "depth_label": "2000 cm (20.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260913093843013.jpg",
            "filename": "flood-hwm-survey_20260913093843013.jpg",
            "original_filename": "flood-hwm-survey_20260913093843013.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260913093843013.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260913093843013.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.366053,
        "lat": -0.317082
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.414161,
          -0.324822
        ]
      },
      "properties": {
        "fid": 39,
        "point_uid": "SB-AGM-039",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Candung",
        "desa_kel": "Bukik Batabuah",
        "is_flooded": true,
        "water_depth_cm": 2000.0,
        "depth_label": "2000 cm (20.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2024-05-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260913111117720.jpg",
            "filename": "flood-hwm-survey_20260913111117720.jpg",
            "original_filename": "flood-hwm-survey_20260913111117720.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260913111117720.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260913111117720.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.414161,
        "lat": -0.324822
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.413948,
          -0.363768
        ]
      },
      "properties": {
        "fid": 40,
        "point_uid": "SB-AGM-040",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Sungai Pua",
        "desa_kel": "Sungai Pua",
        "is_flooded": true,
        "water_depth_cm": 500.0,
        "depth_label": "500 cm (5.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2024-01-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260913115535990.jpg",
            "filename": "flood-hwm-survey_20260913115535990.jpg",
            "original_filename": "flood-hwm-survey_20260913115535990.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260913115535990.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260913115535990.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.413948,
        "lat": -0.363768
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.333026,
          -0.166847
        ]
      },
      "properties": {
        "fid": 41,
        "point_uid": "SB-AGM-041",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palupuh",
        "desa_kel": "Pasia Laweh",
        "is_flooded": true,
        "water_depth_cm": 500.0,
        "depth_label": "500 cm (5.00 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-27",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260914112627748.jpg",
            "filename": "flood-hwm-survey_20260914112627748.jpg",
            "original_filename": "flood-hwm-survey_20260914112627748.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260914112627748.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260914112627748.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.333026,
        "lat": -0.166847
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.333399,
          -0.166007
        ]
      },
      "properties": {
        "fid": 42,
        "point_uid": "SB-AGM-042",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palupuh",
        "desa_kel": "Pasia Laweh",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260914113214554.jpg",
            "filename": "flood-hwm-survey_20260914113214554.jpg",
            "original_filename": "flood-hwm-survey_20260914113214554.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260914113214554.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260914113214554.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.333399,
        "lat": -0.166007
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.315104,
          -0.162323
        ]
      },
      "properties": {
        "fid": 43,
        "point_uid": "SB-AGM-043",
        "kab_kota": "Agam",
        "kab_slug": "Agam",
        "kecamatan": "Palupuh",
        "desa_kel": "Pasia Laweh",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-27",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Agam/flood-hwm-survey_20260914120520096.jpg",
            "filename": "flood-hwm-survey_20260914120520096.jpg",
            "original_filename": "flood-hwm-survey_20260914120520096.jpg",
            "path": "photos/hd/Agam/flood-hwm-survey_20260914120520096.jpg",
            "thumb": "photos/thumbs/Agam/flood-hwm-survey_20260914120520096.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.315104,
        "lat": -0.162323
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.683322,
          -2.152744
        ]
      },
      "properties": {
        "fid": 44,
        "point_uid": "SB-MTW-001",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Selatan",
        "desa_kel": "Saureinu",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 36.0,
        "duration_label": "36 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261021103520167.jpg",
            "filename": "flood-hwm-survey_20261021103520167.jpg",
            "original_filename": "flood-hwm-survey_20261021103520167.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261021103520167.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261021103520167.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.683322,
        "lat": -2.152744
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.676928,
          -2.156337
        ]
      },
      "properties": {
        "fid": 45,
        "point_uid": "SB-MTW-002",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Selatan",
        "desa_kel": "Saureinu",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-09-01",
        "interviewee_role": "Sekretaris Desa / Kelurahan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261021105436747.jpg",
            "filename": "flood-hwm-survey_20261021105436747.jpg",
            "original_filename": "flood-hwm-survey_20261021105436747.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261021105436747.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261021105436747.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.676928,
        "lat": -2.156337
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.676739,
          -2.17031
        ]
      },
      "properties": {
        "fid": 46,
        "point_uid": "SB-MTW-003",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Selatan",
        "desa_kel": "Saureinu",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-08-24",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261021111510196.jpg",
            "filename": "flood-hwm-survey_20261021111510196.jpg",
            "original_filename": "flood-hwm-survey_20261021111510196.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261021111510196.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261021111510196.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.676739,
        "lat": -2.17031
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.732149,
          -2.222526
        ]
      },
      "properties": {
        "fid": 47,
        "point_uid": "SB-MTW-004",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Selatan",
        "desa_kel": "Mara",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 36.0,
        "duration_label": "36 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261021115904624.jpg",
            "filename": "flood-hwm-survey_20261021115904624.jpg",
            "original_filename": "flood-hwm-survey_20261021115904624.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261021115904624.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261021115904624.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.732149,
        "lat": -2.222526
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.842409,
          -2.349546
        ]
      },
      "properties": {
        "fid": 48,
        "point_uid": "SB-MTW-005",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Selatan",
        "desa_kel": "Bosua",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 36.0,
        "duration_label": "36 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261021142613679.jpg",
            "filename": "flood-hwm-survey_20261021142613679.jpg",
            "original_filename": "flood-hwm-survey_20261021142613679.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261021142613679.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261021142613679.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.842409,
        "lat": -2.349546
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.829549,
          -2.335945
        ]
      },
      "properties": {
        "fid": 49,
        "point_uid": "SB-MTW-006",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Selatan",
        "desa_kel": "Bosua",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261021145234441.jpg",
            "filename": "flood-hwm-survey_20261021145234441.jpg",
            "original_filename": "flood-hwm-survey_20261021145234441.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261021145234441.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261021145234441.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.829549,
        "lat": -2.335945
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.805081,
          -2.364933
        ]
      },
      "properties": {
        "fid": 50,
        "point_uid": "SB-MTW-007",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Selatan",
        "desa_kel": "Bosua",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-06-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261021173203269.jpg",
            "filename": "flood-hwm-survey_20261021173203269.jpg",
            "original_filename": "flood-hwm-survey_20261021173203269.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261021173203269.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261021173203269.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.805081,
        "lat": -2.364933
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.599509,
          -2.084634
        ]
      },
      "properties": {
        "fid": 51,
        "point_uid": "SB-MTW-008",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Utara",
        "desa_kel": "Bukit Pamewa",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261022111632309.jpg",
            "filename": "flood-hwm-survey_20261022111632309.jpg",
            "original_filename": "flood-hwm-survey_20261022111632309.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261022111632309.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261022111632309.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.599509,
        "lat": -2.084634
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.569602,
          -2.060278
        ]
      },
      "properties": {
        "fid": 52,
        "point_uid": "SB-MTW-009",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Utara",
        "desa_kel": "Tuapejat",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261022114306611.jpg",
            "filename": "flood-hwm-survey_20261022114306611.jpg",
            "original_filename": "flood-hwm-survey_20261022114306611.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261022114306611.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261022114306611.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.569602,
        "lat": -2.060278
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.569761,
          -2.061174
        ]
      },
      "properties": {
        "fid": 53,
        "point_uid": "SB-MTW-010",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Utara",
        "desa_kel": "Tuapejat",
        "is_flooded": true,
        "water_depth_cm": 60.0,
        "depth_label": "60 cm (0.60 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261022114822952.jpg",
            "filename": "flood-hwm-survey_20261022114822952.jpg",
            "original_filename": "flood-hwm-survey_20261022114822952.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261022114822952.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261022114822952.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.569761,
        "lat": -2.061174
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.575667,
          -2.077144
        ]
      },
      "properties": {
        "fid": 54,
        "point_uid": "SB-MTW-011",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Utara",
        "desa_kel": "Sido Makmur",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261022121412686.jpg",
            "filename": "flood-hwm-survey_20261022121412686.jpg",
            "original_filename": "flood-hwm-survey_20261022121412686.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261022121412686.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261022121412686.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.575667,
        "lat": -2.077144
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.55431,
          -2.10819
        ]
      },
      "properties": {
        "fid": 55,
        "point_uid": "SB-MTW-012",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Utara",
        "desa_kel": "Tuapejat",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-10-22",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261022123258349.jpg",
            "filename": "flood-hwm-survey_20261022123258349.jpg",
            "original_filename": "flood-hwm-survey_20261022123258349.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261022123258349.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261022123258349.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.55431,
        "lat": -2.10819
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.587784,
          -2.055535
        ]
      },
      "properties": {
        "fid": 56,
        "point_uid": "SB-MTW-013",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Utara",
        "desa_kel": "Sipora Jaya",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-26",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261022143034080.jpg",
            "filename": "flood-hwm-survey_20261022143034080.jpg",
            "original_filename": "flood-hwm-survey_20261022143034080.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261022143034080.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261022143034080.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.587784,
        "lat": -2.055535
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.588278,
          -2.055285
        ]
      },
      "properties": {
        "fid": 57,
        "point_uid": "SB-MTW-014",
        "kab_kota": "Kepulauan Mentawai",
        "kab_slug": "Kepulauan_Mentawai",
        "kecamatan": "Sipora Utara",
        "desa_kel": "Sipora Jaya",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kepulauan_Mentawai/flood-hwm-survey_20261022143600580.jpg",
            "filename": "flood-hwm-survey_20261022143600580.jpg",
            "original_filename": "flood-hwm-survey_20261022143600580.jpg",
            "path": "photos/hd/Kepulauan_Mentawai/flood-hwm-survey_20261022143600580.jpg",
            "thumb": "photos/thumbs/Kepulauan_Mentawai/flood-hwm-survey_20261022143600580.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.588278,
        "lat": -2.055285
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.359679,
          -0.307432
        ]
      },
      "properties": {
        "fid": 58,
        "point_uid": "SB-BKT-001",
        "kab_kota": "Kota Bukittinggi",
        "kab_slug": "Kota_Bukittinggi",
        "kecamatan": "Guguak Panjang",
        "desa_kel": "Kayu Kubu",
        "is_flooded": true,
        "water_depth_cm": 90.0,
        "depth_label": "90 cm (0.90 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2026-07-24",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kota_Bukittinggi/flood-hwm-survey_20260912100036205.jpg",
            "filename": "flood-hwm-survey_20260912100036205.jpg",
            "original_filename": "flood-hwm-survey_20260912100036205.jpg",
            "path": "photos/hd/Kota_Bukittinggi/flood-hwm-survey_20260912100036205.jpg",
            "thumb": "photos/thumbs/Kota_Bukittinggi/flood-hwm-survey_20260912100036205.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.359679,
        "lat": -0.307432
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.38603,
          -0.285758
        ]
      },
      "properties": {
        "fid": 59,
        "point_uid": "SB-BKT-002",
        "kab_kota": "Kota Bukittinggi",
        "kab_slug": "Kota_Bukittinggi",
        "kecamatan": "Mandiangin Koto Selayan",
        "desa_kel": "Campago Guguk Bulek",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-01-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Bukittinggi/flood-hwm-survey_20260912144952202.jpg",
            "filename": "flood-hwm-survey_20260912144952202.jpg",
            "original_filename": "flood-hwm-survey_20260912144952202.jpg",
            "path": "photos/hd/Kota_Bukittinggi/flood-hwm-survey_20260912144952202.jpg",
            "thumb": "photos/thumbs/Kota_Bukittinggi/flood-hwm-survey_20260912144952202.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.38603,
        "lat": -0.285758
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.376109,
          -0.311867
        ]
      },
      "properties": {
        "fid": 60,
        "point_uid": "SB-BKT-003",
        "kab_kota": "Kota Bukittinggi",
        "kab_slug": "Kota_Bukittinggi",
        "kecamatan": "Guguak Panjang",
        "desa_kel": "Tarok Dipo",
        "is_flooded": true,
        "water_depth_cm": 55.0,
        "depth_label": "55 cm (0.55 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-06-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Bukittinggi/flood-hwm-survey_20260913095118437.jpg",
            "filename": "flood-hwm-survey_20260913095118437.jpg",
            "original_filename": "flood-hwm-survey_20260913095118437.jpg",
            "path": "photos/hd/Kota_Bukittinggi/flood-hwm-survey_20260913095118437.jpg",
            "thumb": "photos/thumbs/Kota_Bukittinggi/flood-hwm-survey_20260913095118437.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.376109,
        "lat": -0.311867
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.388616,
          -0.315619
        ]
      },
      "properties": {
        "fid": 61,
        "point_uid": "SB-BKT-004",
        "kab_kota": "Kota Bukittinggi",
        "kab_slug": "Kota_Bukittinggi",
        "kecamatan": "Guguak Panjang",
        "desa_kel": "Tarok Dipo",
        "is_flooded": true,
        "water_depth_cm": 60.0,
        "depth_label": "60 cm (0.60 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-04-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Bukittinggi/flood-hwm-survey_20260913100911120.jpg",
            "filename": "flood-hwm-survey_20260913100911120.jpg",
            "original_filename": "flood-hwm-survey_20260913100911120.jpg",
            "path": "photos/hd/Kota_Bukittinggi/flood-hwm-survey_20260913100911120.jpg",
            "thumb": "photos/thumbs/Kota_Bukittinggi/flood-hwm-survey_20260913100911120.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.388616,
        "lat": -0.315619
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.396129,
          -0.314982
        ]
      },
      "properties": {
        "fid": 62,
        "point_uid": "SB-BKT-005",
        "kab_kota": "Kota Bukittinggi",
        "kab_slug": "Kota_Bukittinggi",
        "kecamatan": "Aur Birugo Tigo Baleh",
        "desa_kel": "Pakan Labuah",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-03-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kota_Bukittinggi/flood-hwm-survey_20260913103033800.jpg",
            "filename": "flood-hwm-survey_20260913103033800.jpg",
            "original_filename": "flood-hwm-survey_20260913103033800.jpg",
            "path": "photos/hd/Kota_Bukittinggi/flood-hwm-survey_20260913103033800.jpg",
            "thumb": "photos/thumbs/Kota_Bukittinggi/flood-hwm-survey_20260913103033800.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.396129,
        "lat": -0.314982
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.39658,
          -0.3149
        ]
      },
      "properties": {
        "fid": 63,
        "point_uid": "SB-BKT-006",
        "kab_kota": "Kota Bukittinggi",
        "kab_slug": "Kota_Bukittinggi",
        "kecamatan": "Aur Birugo Tigo Baleh",
        "desa_kel": "Pakan Labuah",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-03-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kota_Bukittinggi/flood-hwm-survey_20260913103703102.jpg",
            "filename": "flood-hwm-survey_20260913103703102.jpg",
            "original_filename": "flood-hwm-survey_20260913103703102.jpg",
            "path": "photos/hd/Kota_Bukittinggi/flood-hwm-survey_20260913103703102.jpg",
            "thumb": "photos/thumbs/Kota_Bukittinggi/flood-hwm-survey_20260913103703102.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.39658,
        "lat": -0.3149
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.377225,
          -0.299892
        ]
      },
      "properties": {
        "fid": 64,
        "point_uid": "SB-BKT-007",
        "kab_kota": "Kota Bukittinggi",
        "kab_slug": "Kota_Bukittinggi",
        "kecamatan": "Mandiangin Koto Selayan",
        "desa_kel": "Pulai Anak Air",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-01-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Bukittinggi/flood-hwm-survey_20260913125118137.jpg",
            "filename": "flood-hwm-survey_20260913125118137.jpg",
            "original_filename": "flood-hwm-survey_20260913125118137.jpg",
            "path": "photos/hd/Kota_Bukittinggi/flood-hwm-survey_20260913125118137.jpg",
            "thumb": "photos/thumbs/Kota_Bukittinggi/flood-hwm-survey_20260913125118137.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.377225,
        "lat": -0.299892
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.382205,
          -0.98371
        ]
      },
      "properties": {
        "fid": 65,
        "point_uid": "SB-PDG-001",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Padang Selatan",
        "desa_kel": "Rawang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-08-03",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905214325448.jpg",
            "filename": "flood-hwm-survey_20260905214325448.jpg",
            "original_filename": "flood-hwm-survey_20260905214325448.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905214325448.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905214325448.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.382205,
        "lat": -0.98371
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.379001,
          -0.97359
        ]
      },
      "properties": {
        "fid": 66,
        "point_uid": "SB-PDG-002",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Padang Selatan",
        "desa_kel": "Mata Air",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-08-03",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905223324654.jpg",
            "filename": "flood-hwm-survey_20260905223324654.jpg",
            "original_filename": "flood-hwm-survey_20260905223324654.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905223324654.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905223324654.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.379001,
        "lat": -0.97359
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.396004,
          -0.978515
        ]
      },
      "properties": {
        "fid": 67,
        "point_uid": "SB-PDG-003",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Lubuk Begalung",
        "desa_kel": "Pegambiran Ampalu Nan XX",
        "is_flooded": true,
        "water_depth_cm": 170.0,
        "depth_label": "170 cm (1.70 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-08-03",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905220333945.jpg",
            "filename": "flood-hwm-survey_20260905220333945.jpg",
            "original_filename": "flood-hwm-survey_20260905220333945.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905220333945.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905220333945.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.396004,
        "lat": -0.978515
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.373607,
          -0.881619
        ]
      },
      "properties": {
        "fid": 68,
        "point_uid": "SB-PDG-004",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Koto Tangah",
        "desa_kel": "Dadok Tunggul Hitam",
        "is_flooded": true,
        "water_depth_cm": 160.0,
        "depth_label": "160 cm (1.60 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-08-03",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905224627988.jpg",
            "filename": "flood-hwm-survey_20260905224627988.jpg",
            "original_filename": "flood-hwm-survey_20260905224627988.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905224627988.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905224627988.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.373607,
        "lat": -0.881619
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.379043,
          -0.881381
        ]
      },
      "properties": {
        "fid": 69,
        "point_uid": "SB-PDG-005",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Koto Tangah",
        "desa_kel": "Aie Pacah",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-08-03",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905225938068.jpg",
            "filename": "flood-hwm-survey_20260905225938068.jpg",
            "original_filename": "flood-hwm-survey_20260905225938068.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905225938068.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905225938068.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.379043,
        "lat": -0.881381
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.367986,
          -0.84154
        ]
      },
      "properties": {
        "fid": 70,
        "point_uid": "SB-PDG-006",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Koto Tangah",
        "desa_kel": "Koto Panjang Ikua Koto",
        "is_flooded": true,
        "water_depth_cm": 500.0,
        "depth_label": "500 cm (5.00 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905230545579.jpg",
            "filename": "flood-hwm-survey_20260905230545579.jpg",
            "original_filename": "flood-hwm-survey_20260905230545579.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905230545579.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905230545579.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.367986,
        "lat": -0.84154
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.374177,
          -0.910837
        ]
      },
      "properties": {
        "fid": 71,
        "point_uid": "SB-PDG-007",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Nanggalo",
        "desa_kel": "Gurun Laweh",
        "is_flooded": true,
        "water_depth_cm": 300.0,
        "depth_label": "300 cm (3.00 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905231316588.jpg",
            "filename": "flood-hwm-survey_20260905231316588.jpg",
            "original_filename": "flood-hwm-survey_20260905231316588.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905231316588.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905231316588.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.374177,
        "lat": -0.910837
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.424442,
          -0.878045
        ]
      },
      "properties": {
        "fid": 72,
        "point_uid": "SB-PDG-008",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Kuranji",
        "desa_kel": "Kuranji",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 18.0,
        "duration_label": "18 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905232102143.jpg",
            "filename": "flood-hwm-survey_20260905232102143.jpg",
            "original_filename": "flood-hwm-survey_20260905232102143.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905232102143.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905232102143.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.424442,
        "lat": -0.878045
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.422878,
          -0.880708
        ]
      },
      "properties": {
        "fid": 73,
        "point_uid": "SB-PDG-009",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Kuranji",
        "desa_kel": "Kuranji",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905232538046.jpg",
            "filename": "flood-hwm-survey_20260905232538046.jpg",
            "original_filename": "flood-hwm-survey_20260905232538046.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905232538046.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905232538046.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.422878,
        "lat": -0.880708
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.4541,
          -0.910931
        ]
      },
      "properties": {
        "fid": 74,
        "point_uid": "SB-PDG-010",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Pauh",
        "desa_kel": "Lambung Bukit",
        "is_flooded": true,
        "water_depth_cm": 250.0,
        "depth_label": "250 cm (2.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905232813714.jpg",
            "filename": "flood-hwm-survey_20260905232813714.jpg",
            "original_filename": "flood-hwm-survey_20260905232813714.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905232813714.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905232813714.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.4541,
        "lat": -0.910931
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.385554,
          -0.977439
        ]
      },
      "properties": {
        "fid": 75,
        "point_uid": "SB-PDG-011",
        "kab_kota": "Kota Padang",
        "kab_slug": "Kota_Padang",
        "kecamatan": "Padang Selatan",
        "desa_kel": "Mata Air",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Padang/flood-hwm-survey_20260905222013265.jpg",
            "filename": "flood-hwm-survey_20260905222013265.jpg",
            "original_filename": "flood-hwm-survey_20260905222013265.jpg",
            "path": "photos/hd/Kota_Padang/flood-hwm-survey_20260905222013265.jpg",
            "thumb": "photos/thumbs/Kota_Padang/flood-hwm-survey_20260905222013265.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.385554,
        "lat": -0.977439
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.39686,
          -0.456095
        ]
      },
      "properties": {
        "fid": 76,
        "point_uid": "SB-PPJ-001",
        "kab_kota": "Kota Padang Panjang",
        "kab_slug": "Kota_Padang_Panjang",
        "kecamatan": "Padang Panjang Barat",
        "desa_kel": "Pasar Usang",
        "is_flooded": true,
        "water_depth_cm": 60.0,
        "depth_label": "60 cm (0.60 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-05-12",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Padang_Panjang/flood-hwm-survey_20260911091713322.jpg",
            "filename": "flood-hwm-survey_20260911091713322.jpg",
            "original_filename": "flood-hwm-survey_20260911091713322.jpg",
            "path": "photos/hd/Kota_Padang_Panjang/flood-hwm-survey_20260911091713322.jpg",
            "thumb": "photos/thumbs/Kota_Padang_Panjang/flood-hwm-survey_20260911091713322.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.39686,
        "lat": -0.456095
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.397063,
          -0.457608
        ]
      },
      "properties": {
        "fid": 77,
        "point_uid": "SB-PPJ-002",
        "kab_kota": "Kota Padang Panjang",
        "kab_slug": "Kota_Padang_Panjang",
        "kecamatan": "Padang Panjang Barat",
        "desa_kel": "Pasar Usang",
        "is_flooded": true,
        "water_depth_cm": 300.0,
        "depth_label": "300 cm (3.00 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2024-05-12",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.397063,
        "lat": -0.457608
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.367853,
          -0.475187
        ]
      },
      "properties": {
        "fid": 78,
        "point_uid": "SB-PPJ-003",
        "kab_kota": "Kota Padang Panjang",
        "kab_slug": "Kota_Padang_Panjang",
        "kecamatan": "Padang Panjang Barat",
        "desa_kel": "Silaing Bawah",
        "is_flooded": true,
        "water_depth_cm": 340.0,
        "depth_label": "340 cm (3.40 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Hutan",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.367853,
        "lat": -0.475187
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.427722,
          -0.46352
        ]
      },
      "properties": {
        "fid": 79,
        "point_uid": "SB-PPJ-004",
        "kab_kota": "Kota Padang Panjang",
        "kab_slug": "Kota_Padang_Panjang",
        "kecamatan": "Padang Panjang Timur",
        "desa_kel": "Sigando",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Kota_Padang_Panjang/flood-hwm-survey_20260911140113608.jpg",
            "filename": "flood-hwm-survey_20260911140113608.jpg",
            "original_filename": "flood-hwm-survey_20260911140113608.jpg",
            "path": "photos/hd/Kota_Padang_Panjang/flood-hwm-survey_20260911140113608.jpg",
            "thumb": "photos/thumbs/Kota_Padang_Panjang/flood-hwm-survey_20260911140113608.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.427722,
        "lat": -0.46352
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.427658,
          -0.469008
        ]
      },
      "properties": {
        "fid": 80,
        "point_uid": "SB-PPJ-005",
        "kab_kota": "Kota Padang Panjang",
        "kab_slug": "Kota_Padang_Panjang",
        "kecamatan": "Padang Panjang Timur",
        "desa_kel": "Sigando",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "not_recorded",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.427658,
        "lat": -0.469008
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.126762,
          -0.576479
        ]
      },
      "properties": {
        "fid": 81,
        "point_uid": "SB-PRM-001",
        "kab_kota": "Kota Pariaman",
        "kab_slug": "Kota_Pariaman",
        "kecamatan": "Pariaman Utara",
        "desa_kel": "Tungkal Selatan",
        "is_flooded": true,
        "water_depth_cm": 400.0,
        "depth_label": "400 cm (4.00 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-08-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Pariaman/flood-hwm-survey_20260925151044587.jpg",
            "filename": "flood-hwm-survey_20260925151044587.jpg",
            "original_filename": "flood-hwm-survey_20260925151044587.jpg",
            "path": "photos/hd/Kota_Pariaman/flood-hwm-survey_20260925151044587.jpg",
            "thumb": "photos/thumbs/Kota_Pariaman/flood-hwm-survey_20260925151044587.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.126762,
        "lat": -0.576479
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.125175,
          -0.578285
        ]
      },
      "properties": {
        "fid": 82,
        "point_uid": "SB-PRM-002",
        "kab_kota": "Kota Pariaman",
        "kab_slug": "Kota_Pariaman",
        "kecamatan": "Pariaman Utara",
        "desa_kel": "Sikapak Barat",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2026-08-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Pariaman/flood-hwm-survey_20260925151702909.jpg",
            "filename": "flood-hwm-survey_20260925151702909.jpg",
            "original_filename": "flood-hwm-survey_20260925151702909.jpg",
            "path": "photos/hd/Kota_Pariaman/flood-hwm-survey_20260925151702909.jpg",
            "thumb": "photos/thumbs/Kota_Pariaman/flood-hwm-survey_20260925151702909.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.125175,
        "lat": -0.578285
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.122606,
          -0.580625
        ]
      },
      "properties": {
        "fid": 83,
        "point_uid": "SB-PRM-003",
        "kab_kota": "Kota Pariaman",
        "kab_slug": "Kota_Pariaman",
        "kecamatan": "Pariaman Utara",
        "desa_kel": "Cubadak Air",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2026-08-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Pariaman/flood-hwm-survey_20260925152303444.jpg",
            "filename": "flood-hwm-survey_20260925152303444.jpg",
            "original_filename": "flood-hwm-survey_20260925152303444.jpg",
            "path": "photos/hd/Kota_Pariaman/flood-hwm-survey_20260925152303444.jpg",
            "thumb": "photos/thumbs/Kota_Pariaman/flood-hwm-survey_20260925152303444.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.122606,
        "lat": -0.580625
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.180457,
          -0.611131
        ]
      },
      "properties": {
        "fid": 84,
        "point_uid": "SB-PRM-004",
        "kab_kota": "Kota Pariaman",
        "kab_slug": "Kota_Pariaman",
        "kecamatan": "Pariaman Selatan",
        "desa_kel": "Punggung Lading",
        "is_flooded": true,
        "water_depth_cm": 500.0,
        "depth_label": "500 cm (5.00 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-08-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Pariaman/flood-hwm-survey_20260925155138452.jpg",
            "filename": "flood-hwm-survey_20260925155138452.jpg",
            "original_filename": "flood-hwm-survey_20260925155138452.jpg",
            "path": "photos/hd/Kota_Pariaman/flood-hwm-survey_20260925155138452.jpg",
            "thumb": "photos/thumbs/Kota_Pariaman/flood-hwm-survey_20260925155138452.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.180457,
        "lat": -0.611131
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.681709,
          -0.20869
        ]
      },
      "properties": {
        "fid": 85,
        "point_uid": "SB-PYK-001",
        "kab_kota": "Kota Payakumbuh",
        "kab_slug": "Kota_Payakumbuh",
        "kecamatan": "Payakumbuh Timur",
        "desa_kel": "Koto Panjang",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 60.0,
        "duration_label": "60 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-01-01",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Payakumbuh/flood-hwm-survey_20260926092105612.jpg",
            "filename": "flood-hwm-survey_20260926092105612.jpg",
            "original_filename": "flood-hwm-survey_20260926092105612.jpg",
            "path": "photos/hd/Kota_Payakumbuh/flood-hwm-survey_20260926092105612.jpg",
            "thumb": "photos/thumbs/Kota_Payakumbuh/flood-hwm-survey_20260926092105612.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.681709,
        "lat": -0.20869
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.65504,
          -0.188505
        ]
      },
      "properties": {
        "fid": 86,
        "point_uid": "SB-PYK-002",
        "kab_kota": "Kota Payakumbuh",
        "kab_slug": "Kota_Payakumbuh",
        "kecamatan": "Payakumbuh Utara",
        "desa_kel": "Ompang Tanah Sirah",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Tidak Tercatat",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Payakumbuh/flood-hwm-survey_20260928094836602.jpg",
            "filename": "flood-hwm-survey_20260928094836602.jpg",
            "original_filename": "flood-hwm-survey_20260928094836602.jpg",
            "path": "photos/hd/Kota_Payakumbuh/flood-hwm-survey_20260928094836602.jpg",
            "thumb": "photos/thumbs/Kota_Payakumbuh/flood-hwm-survey_20260928094836602.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.65504,
        "lat": -0.188505
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.634035,
          -0.229851
        ]
      },
      "properties": {
        "fid": 87,
        "point_uid": "SB-PYK-007",
        "kab_kota": "Kota Payakumbuh",
        "kab_slug": "Kota_Payakumbuh",
        "kecamatan": "Payakumbuh Barat",
        "desa_kel": "Nunang Daya Bangun",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-05-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Payakumbuh/flood-hwm-survey_20260928110848909.jpg",
            "filename": "flood-hwm-survey_20260928110848909.jpg",
            "original_filename": "flood-hwm-survey_20260928110848909.jpg",
            "path": "photos/hd/Kota_Payakumbuh/flood-hwm-survey_20260928110848909.jpg",
            "thumb": "photos/thumbs/Kota_Payakumbuh/flood-hwm-survey_20260928110848909.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.634035,
        "lat": -0.229851
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.610408,
          -0.209736
        ]
      },
      "properties": {
        "fid": 88,
        "point_uid": "SB-PYK-008",
        "kab_kota": "Kota Payakumbuh",
        "kab_slug": "Kota_Payakumbuh",
        "kecamatan": "Lamposi Tigo Nagori",
        "desa_kel": "Padang Sikabu",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 252.0,
        "duration_label": "252 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-23",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Payakumbuh/flood-hwm-survey_20260928115618445.jpg",
            "filename": "flood-hwm-survey_20260928115618445.jpg",
            "original_filename": "flood-hwm-survey_20260928115618445.jpg",
            "path": "photos/hd/Kota_Payakumbuh/flood-hwm-survey_20260928115618445.jpg",
            "thumb": "photos/thumbs/Kota_Payakumbuh/flood-hwm-survey_20260928115618445.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.610408,
        "lat": -0.209736
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.664385,
          -0.232807
        ]
      },
      "properties": {
        "fid": 89,
        "point_uid": "SB-PYK-009",
        "kab_kota": "Kota Payakumbuh",
        "kab_slug": "Kota_Payakumbuh",
        "kecamatan": "Payakumbuh Timur",
        "desa_kel": "Padang Alai Bodi",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2024-11-20",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Payakumbuh/flood-hwm-survey_20260928123122251.jpg",
            "filename": "flood-hwm-survey_20260928123122251.jpg",
            "original_filename": "flood-hwm-survey_20260928123122251.jpg",
            "path": "photos/hd/Kota_Payakumbuh/flood-hwm-survey_20260928123122251.jpg",
            "thumb": "photos/thumbs/Kota_Payakumbuh/flood-hwm-survey_20260928123122251.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.664385,
        "lat": -0.232807
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.633782,
          -0.229521
        ]
      },
      "properties": {
        "fid": 90,
        "point_uid": "SB-PYK-010",
        "kab_kota": "Kota Payakumbuh",
        "kab_slug": "Kota_Payakumbuh",
        "kecamatan": "Payakumbuh Barat",
        "desa_kel": "Nunang Daya Bangun",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-05-18",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Payakumbuh/flood-hwm-survey_20260928110526338.jpg",
            "filename": "flood-hwm-survey_20260928110526338.jpg",
            "original_filename": "flood-hwm-survey_20260928110526338.jpg",
            "path": "photos/hd/Kota_Payakumbuh/flood-hwm-survey_20260928110526338.jpg",
            "thumb": "photos/thumbs/Kota_Payakumbuh/flood-hwm-survey_20260928110526338.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.633782,
        "lat": -0.229521
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.613498,
          -0.207467
        ]
      },
      "properties": {
        "fid": 91,
        "point_uid": "SB-PYK-011",
        "kab_kota": "Kota Payakumbuh",
        "kab_slug": "Kota_Payakumbuh",
        "kecamatan": "Lamposi Tigo Nagori",
        "desa_kel": "Padang Sikabu",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 86.0,
        "duration_label": "86 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Payakumbuh/flood-hwm-survey_20260928114424573.jpg",
            "filename": "flood-hwm-survey_20260928114424573.jpg",
            "original_filename": "flood-hwm-survey_20260928114424573.jpg",
            "path": "photos/hd/Kota_Payakumbuh/flood-hwm-survey_20260928114424573.jpg",
            "thumb": "photos/thumbs/Kota_Payakumbuh/flood-hwm-survey_20260928114424573.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.613498,
        "lat": -0.207467
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.613564,
          -0.208646
        ]
      },
      "properties": {
        "fid": 92,
        "point_uid": "SB-PYK-012",
        "kab_kota": "Kota Payakumbuh",
        "kab_slug": "Kota_Payakumbuh",
        "kecamatan": "Lamposi Tigo Nagori",
        "desa_kel": "Padang Sikabu",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 80.0,
        "duration_label": "80 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Payakumbuh/flood-hwm-survey_20260928115150060.jpg",
            "filename": "flood-hwm-survey_20260928115150060.jpg",
            "original_filename": "flood-hwm-survey_20260928115150060.jpg",
            "path": "photos/hd/Kota_Payakumbuh/flood-hwm-survey_20260928115150060.jpg",
            "thumb": "photos/thumbs/Kota_Payakumbuh/flood-hwm-survey_20260928115150060.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.613564,
        "lat": -0.208646
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.660329,
          -0.80462
        ]
      },
      "properties": {
        "fid": 93,
        "point_uid": "SB-KSL-001",
        "kab_kota": "Kota Solok",
        "kab_slug": "Kota_Solok",
        "kecamatan": "Lubuk Sikarah",
        "desa_kel": "Kampai Tabu Karambia",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-09-22",
        "interviewee_role": "Sekretaris Desa / Kelurahan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Solok/flood-hwm-survey_20261007103249379.jpg",
            "filename": "flood-hwm-survey_20261007103249379.jpg",
            "original_filename": "flood-hwm-survey_20261007103249379.jpg",
            "path": "photos/hd/Kota_Solok/flood-hwm-survey_20261007103249379.jpg",
            "thumb": "photos/thumbs/Kota_Solok/flood-hwm-survey_20261007103249379.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.660329,
        "lat": -0.80462
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.654375,
          -0.804317
        ]
      },
      "properties": {
        "fid": 94,
        "point_uid": "SB-KSL-002",
        "kab_kota": "Kota Solok",
        "kab_slug": "Kota_Solok",
        "kecamatan": "Lubuk Sikarah",
        "desa_kel": "Kampai Tabu Karambia",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Kota_Solok/flood-hwm-survey_20261007104724607.jpg",
            "filename": "flood-hwm-survey_20261007104724607.jpg",
            "original_filename": "flood-hwm-survey_20261007104724607.jpg",
            "path": "photos/hd/Kota_Solok/flood-hwm-survey_20261007104724607.jpg",
            "thumb": "photos/thumbs/Kota_Solok/flood-hwm-survey_20261007104724607.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.654375,
        "lat": -0.804317
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.655673,
          -0.793583
        ]
      },
      "properties": {
        "fid": 95,
        "point_uid": "SB-KSL-003",
        "kab_kota": "Kota Solok",
        "kab_slug": "Kota_Solok",
        "kecamatan": "Tanjung Harapan",
        "desa_kel": "Koto Panjang",
        "is_flooded": true,
        "water_depth_cm": 203.0,
        "depth_label": "203 cm (2.03 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Kota_Solok/flood-hwm-survey_20261007110253567.jpg",
            "filename": "flood-hwm-survey_20261007110253567.jpg",
            "original_filename": "flood-hwm-survey_20261007110253567.jpg",
            "path": "photos/hd/Kota_Solok/flood-hwm-survey_20261007110253567.jpg",
            "thumb": "photos/thumbs/Kota_Solok/flood-hwm-survey_20261007110253567.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.655673,
        "lat": -0.793583
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.64253,
          -0.792357
        ]
      },
      "properties": {
        "fid": 96,
        "point_uid": "SB-KSL-004",
        "kab_kota": "Kota Solok",
        "kab_slug": "Kota_Solok",
        "kecamatan": "Lubuk Sikarah",
        "desa_kel": "Tanah Garam",
        "is_flooded": true,
        "water_depth_cm": 70.0,
        "depth_label": "70 cm (0.70 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Solok/flood-hwm-survey_20261007112548621.jpg",
            "filename": "flood-hwm-survey_20261007112548621.jpg",
            "original_filename": "flood-hwm-survey_20261007112548621.jpg",
            "path": "photos/hd/Kota_Solok/flood-hwm-survey_20261007112548621.jpg",
            "thumb": "photos/thumbs/Kota_Solok/flood-hwm-survey_20261007112548621.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.64253,
        "lat": -0.792357
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.662382,
          -0.783058
        ]
      },
      "properties": {
        "fid": 97,
        "point_uid": "SB-KSL-005",
        "kab_kota": "Kota Solok",
        "kab_slug": "Kota_Solok",
        "kecamatan": "Tanjung Harapan",
        "desa_kel": "Tanjung Paku",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Solok/flood-hwm-survey_20261007114354267.jpg",
            "filename": "flood-hwm-survey_20261007114354267.jpg",
            "original_filename": "flood-hwm-survey_20261007114354267.jpg",
            "path": "photos/hd/Kota_Solok/flood-hwm-survey_20261007114354267.jpg",
            "thumb": "photos/thumbs/Kota_Solok/flood-hwm-survey_20261007114354267.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.662382,
        "lat": -0.783058
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.654495,
          -0.795642
        ]
      },
      "properties": {
        "fid": 98,
        "point_uid": "SB-KSL-006",
        "kab_kota": "Kota Solok",
        "kab_slug": "Kota_Solok",
        "kecamatan": "Lubuk Sikarah",
        "desa_kel": "Sinapa Piliang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Kota_Solok/20261007_104910AMByGPSMapCamera.jpg",
            "filename": "20261007_104910AMByGPSMapCamera.jpg",
            "original_filename": "20261007_104910AMByGPSMapCamera.jpg",
            "path": "photos/hd/Kota_Solok/20261007_104910AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Kota_Solok/20261007_104910AMByGPSMapCamera.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.654495,
        "lat": -0.795642
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.557672,
          -0.242271
        ]
      },
      "properties": {
        "fid": 99,
        "point_uid": "SB-LPK-002",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Akabiluru",
        "desa_kel": "Durian Gadang",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260925102730002.jpg",
            "filename": "flood-hwm-survey_20260925102730002.jpg",
            "original_filename": "flood-hwm-survey_20260925102730002.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260925102730002.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260925102730002.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.557672,
        "lat": -0.242271
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.485917,
          -0.168541
        ]
      },
      "properties": {
        "fid": 100,
        "point_uid": "SB-LPK-003",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Akabiluru",
        "desa_kel": "Pauh Sangik",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Tidak Tercatat",
        "event_date": "2025-11-23",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260925103408704.jpg",
            "filename": "flood-hwm-survey_20260925103408704.jpg",
            "original_filename": "flood-hwm-survey_20260925103408704.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260925103408704.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260925103408704.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.485917,
        "lat": -0.168541
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.554722,
          -0.10592
        ]
      },
      "properties": {
        "fid": 101,
        "point_uid": "SB-LPK-004",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Mungka",
        "desa_kel": "Jopang Manganti",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Tidak Tercatat",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Tidak Tercatat",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260925130528828.jpg",
            "filename": "flood-hwm-survey_20260925130528828.jpg",
            "original_filename": "flood-hwm-survey_20260925130528828.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260925130528828.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260925130528828.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.554722,
        "lat": -0.10592
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.45801,
          -0.101949
        ]
      },
      "properties": {
        "fid": 102,
        "point_uid": "SB-LPK-006",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Suliki",
        "desa_kel": "Suliki",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-12-01",
        "interviewee_role": "Anggota Destana",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260925143239713.jpg",
            "filename": "flood-hwm-survey_20260925143239713.jpg",
            "original_filename": "flood-hwm-survey_20260925143239713.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260925143239713.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260925143239713.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.45801,
        "lat": -0.101949
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.691632,
          -0.218825
        ]
      },
      "properties": {
        "fid": 103,
        "point_uid": "SB-LPK-007",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Taram",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 96.0,
        "duration_label": "96 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2024-05-13",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260926093346703.jpg",
            "filename": "flood-hwm-survey_20260926093346703.jpg",
            "original_filename": "flood-hwm-survey_20260926093346703.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260926093346703.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260926093346703.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.691632,
        "lat": -0.218825
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.69941,
          -0.218004
        ]
      },
      "properties": {
        "fid": 104,
        "point_uid": "SB-LPK-008",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Taram",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 108.0,
        "duration_label": "108 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-01-01",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260926095016464.jpg",
            "filename": "flood-hwm-survey_20260926095016464.jpg",
            "original_filename": "flood-hwm-survey_20260926095016464.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260926095016464.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260926095016464.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.69941,
        "lat": -0.218004
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.718338,
          -0.237132
        ]
      },
      "properties": {
        "fid": 105,
        "point_uid": "SB-LPK-009",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Lareh Sago Halaban",
        "desa_kel": "Balai Panjang",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-23",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260926103057609.jpg",
            "filename": "flood-hwm-survey_20260926103057609.jpg",
            "original_filename": "flood-hwm-survey_20260926103057609.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260926103057609.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260926103057609.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.718338,
        "lat": -0.237132
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.751917,
          -0.250544
        ]
      },
      "properties": {
        "fid": 106,
        "point_uid": "SB-LPK-010",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Lareh Sago Halaban",
        "desa_kel": "Batu Payuang",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-23",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260926110716525.jpg",
            "filename": "flood-hwm-survey_20260926110716525.jpg",
            "original_filename": "flood-hwm-survey_20260926110716525.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260926110716525.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260926110716525.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.751917,
        "lat": -0.250544
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.754425,
          -0.262549
        ]
      },
      "properties": {
        "fid": 107,
        "point_uid": "SB-LPK-011",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Lareh Sago Halaban",
        "desa_kel": "Sitanang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-09-26",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260926113842899.jpg",
            "filename": "flood-hwm-survey_20260926113842899.jpg",
            "original_filename": "flood-hwm-survey_20260926113842899.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260926113842899.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260926113842899.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.754425,
        "lat": -0.262549
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.771888,
          -0.309221
        ]
      },
      "properties": {
        "fid": 108,
        "point_uid": "SB-LPK-012",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Lareh Sago Halaban",
        "desa_kel": "Ampalu",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Tidak Tercatat",
        "event_date": "2026-05-13",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260926131934999.jpg",
            "filename": "flood-hwm-survey_20260926131934999.jpg",
            "original_filename": "flood-hwm-survey_20260926131934999.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260926131934999.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260926131934999.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.771888,
        "lat": -0.309221
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.665872,
          -0.187802
        ]
      },
      "properties": {
        "fid": 109,
        "point_uid": "SB-LPK-013",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Batu Balang",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-10",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260929092432459.jpg",
            "filename": "flood-hwm-survey_20260929092432459.jpg",
            "original_filename": "flood-hwm-survey_20260929092432459.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260929092432459.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260929092432459.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.665872,
        "lat": -0.187802
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.676766,
          -0.177064
        ]
      },
      "properties": {
        "fid": 110,
        "point_uid": "SB-LPK-014",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Batu Balang",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-09-22",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260929094507289.jpg",
            "filename": "flood-hwm-survey_20260929094507289.jpg",
            "original_filename": "flood-hwm-survey_20260929094507289.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260929094507289.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260929094507289.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.676766,
        "lat": -0.177064
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.679825,
          -0.186707
        ]
      },
      "properties": {
        "fid": 111,
        "point_uid": "SB-LPK-015",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Batu Balang",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 120.0,
        "duration_label": "120 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2024-09-11",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260929102156401.jpg",
            "filename": "flood-hwm-survey_20260929102156401.jpg",
            "original_filename": "flood-hwm-survey_20260929102156401.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260929102156401.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260929102156401.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.679825,
        "lat": -0.186707
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.65376,
          -0.179927
        ]
      },
      "properties": {
        "fid": 112,
        "point_uid": "SB-LPK-016",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Koto Tuo",
        "is_flooded": true,
        "water_depth_cm": 15.0,
        "depth_label": "15 cm (0.15 m)",
        "flood_duration_hrs": 5.0,
        "duration_label": "5 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-23",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260929104042075.jpg",
            "filename": "flood-hwm-survey_20260929104042075.jpg",
            "original_filename": "flood-hwm-survey_20260929104042075.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260929104042075.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260929104042075.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.65376,
        "lat": -0.179927
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.634011,
          -0.173604
        ]
      },
      "properties": {
        "fid": 113,
        "point_uid": "SB-LPK-017",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Koto Tuo",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260929105128323.jpg",
            "filename": "flood-hwm-survey_20260929105128323.jpg",
            "original_filename": "flood-hwm-survey_20260929105128323.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260929105128323.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260929105128323.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.634011,
        "lat": -0.173604
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.556436,
          -0.243628
        ]
      },
      "properties": {
        "fid": 114,
        "point_uid": "SB-LPK-018",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Akabiluru",
        "desa_kel": "Durian Gadang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-23",
        "interviewee_role": "Camat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260925093633168.jpg",
            "filename": "flood-hwm-survey_20260925093633168.jpg",
            "original_filename": "flood-hwm-survey_20260925093633168.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260925093633168.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260925093633168.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.556436,
        "lat": -0.243628
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.485943,
          -0.168632
        ]
      },
      "properties": {
        "fid": 115,
        "point_uid": "SB-LPK-019",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Akabiluru",
        "desa_kel": "Pauh Sangik",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260925102942734.jpg",
            "filename": "flood-hwm-survey_20260925102942734.jpg",
            "original_filename": "flood-hwm-survey_20260925102942734.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260925102942734.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260925102942734.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.485943,
        "lat": -0.168632
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.716604,
          -0.237382
        ]
      },
      "properties": {
        "fid": 116,
        "point_uid": "SB-LPK-020",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Lareh Sago Halaban",
        "desa_kel": "Bukik Sikumpa",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260926103702136.jpg",
            "filename": "flood-hwm-survey_20260926103702136.jpg",
            "original_filename": "flood-hwm-survey_20260926103702136.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260926103702136.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260926103702136.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.716604,
        "lat": -0.237382
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.679453,
          -0.186971
        ]
      },
      "properties": {
        "fid": 117,
        "point_uid": "SB-LPK-021",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Batu Balang",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 140.0,
        "duration_label": "140 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2024-03-20",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260929102218201.jpg",
            "filename": "flood-hwm-survey_20260929102218201.jpg",
            "original_filename": "flood-hwm-survey_20260929102218201.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260929102218201.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260929102218201.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.679453,
        "lat": -0.186971
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.636105,
          -0.174271
        ]
      },
      "properties": {
        "fid": 118,
        "point_uid": "SB-LPK-022",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Harau",
        "desa_kel": "Koto Tuo",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Tidak Tercatat",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Tidak Tercatat",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Lima_Puluh_Kota/flood-hwm-survey_20260929104959188.jpg",
            "filename": "flood-hwm-survey_20260929104959188.jpg",
            "original_filename": "flood-hwm-survey_20260929104959188.jpg",
            "path": "photos/hd/Lima_Puluh_Kota/flood-hwm-survey_20260929104959188.jpg",
            "thumb": "photos/thumbs/Lima_Puluh_Kota/flood-hwm-survey_20260929104959188.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.636105,
        "lat": -0.174271
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.73728,
          0.080885
        ]
      },
      "properties": {
        "fid": 119,
        "point_uid": "SB-LPK-023",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 300.0,
        "depth_label": "300 cm (3.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Hutan",
        "event_date": "2017-03-03",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.73728,
        "lat": 0.080885
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.745594,
          0.072382
        ]
      },
      "properties": {
        "fid": 120,
        "point_uid": "SB-LPK-024",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 25.0,
        "depth_label": "25 cm (0.25 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Hutan",
        "event_date": "2025-11-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.745594,
        "lat": 0.072382
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.734672,
          0.089153
        ]
      },
      "properties": {
        "fid": 121,
        "point_uid": "SB-LPK-025",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-12-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.734672,
        "lat": 0.089153
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.727954,
          0.092657
        ]
      },
      "properties": {
        "fid": 122,
        "point_uid": "SB-LPK-026",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 87.0,
        "depth_label": "87 cm (0.87 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-09-02",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.727954,
        "lat": 0.092657
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.724705,
          0.094407
        ]
      },
      "properties": {
        "fid": 123,
        "point_uid": "SB-LPK-027",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 85.0,
        "depth_label": "85 cm (0.85 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-12-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.724705,
        "lat": 0.094407
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.72123,
          0.095663
        ]
      },
      "properties": {
        "fid": 124,
        "point_uid": "SB-LPK-028",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-12-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.72123,
        "lat": 0.095663
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.722567,
          0.098889
        ]
      },
      "properties": {
        "fid": 125,
        "point_uid": "SB-LPK-029",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2023-12-29",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.722567,
        "lat": 0.098889
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.698037,
          0.074635
        ]
      },
      "properties": {
        "fid": 126,
        "point_uid": "SB-LPK-030",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 15.0,
        "depth_label": "15 cm (0.15 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2023-12-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.698037,
        "lat": 0.074635
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.697857,
          0.075406
        ]
      },
      "properties": {
        "fid": 127,
        "point_uid": "SB-LPK-031",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 90.0,
        "depth_label": "90 cm (0.90 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2023-12-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.697857,
        "lat": 0.075406
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.699402,
          0.074742
        ]
      },
      "properties": {
        "fid": 128,
        "point_uid": "SB-LPK-032",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 25.0,
        "depth_label": "25 cm (0.25 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2023-12-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.699402,
        "lat": 0.074742
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.752868,
          0.060125
        ]
      },
      "properties": {
        "fid": 129,
        "point_uid": "SB-LPK-033",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Pangkalan",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Hutan",
        "event_date": "2024-11-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.752868,
        "lat": 0.060125
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.756508,
          0.046381
        ]
      },
      "properties": {
        "fid": 130,
        "point_uid": "SB-LPK-034",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Manggilang",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-11-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.756508,
        "lat": 0.046381
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.554687,
          0.239747
        ]
      },
      "properties": {
        "fid": 131,
        "point_uid": "SB-LPK-035",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Kapur IX",
        "desa_kel": "Muaro Paiti",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2025-02-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.554687,
        "lat": 0.239747
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.630135,
          0.1253
        ]
      },
      "properties": {
        "fid": 132,
        "point_uid": "SB-LPK-036",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Gunuang Malintang",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-26",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.630135,
        "lat": 0.1253
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.635677,
          0.121398
        ]
      },
      "properties": {
        "fid": 133,
        "point_uid": "SB-LPK-037",
        "kab_kota": "Lima Puluh Kota",
        "kab_slug": "Lima_Puluh_Kota",
        "kecamatan": "Pangkalan Koto Baru",
        "desa_kel": "Gunuang Malintang",
        "is_flooded": true,
        "water_depth_cm": 67.0,
        "depth_label": "67 cm (0.67 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-26",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "missing_file",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.635677,
        "lat": 0.121398
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.33378,
          -0.568497
        ]
      },
      "properties": {
        "fid": 134,
        "point_uid": "SB-PPR-001",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Kayu Tanam",
        "desa_kel": "Anduriang",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260911105617665.jpg",
            "filename": "flood-hwm-survey_20260911105617665.jpg",
            "original_filename": "flood-hwm-survey_20260911105617665.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260911105617665.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260911105617665.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.33378,
        "lat": -0.568497
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.338258,
          -0.554213
        ]
      },
      "properties": {
        "fid": 135,
        "point_uid": "SB-PPR-002",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Kayu Tanam",
        "desa_kel": "Kayu Tanam",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260911112256645.jpg",
            "filename": "flood-hwm-survey_20260911112256645.jpg",
            "original_filename": "flood-hwm-survey_20260911112256645.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260911112256645.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260911112256645.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.338258,
        "lat": -0.554213
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.339675,
          -0.636027
        ]
      },
      "properties": {
        "fid": 136,
        "point_uid": "SB-PPR-003",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Kayu Tanam",
        "desa_kel": "Anduriang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260913114856314.jpg",
            "filename": "flood-hwm-survey_20260913114856314.jpg",
            "original_filename": "flood-hwm-survey_20260913114856314.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260913114856314.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260913114856314.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.339675,
        "lat": -0.636027
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.339752,
          -0.635372
        ]
      },
      "properties": {
        "fid": 137,
        "point_uid": "SB-PPR-004",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Kayu Tanam",
        "desa_kel": "Anduriang",
        "is_flooded": true,
        "water_depth_cm": 262.0,
        "depth_label": "262 cm (2.62 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Tidak Tercatat",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Tidak Tercatat",
        "event_date": "2025-11-25",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.339752,
        "lat": -0.635372
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.352655,
          -0.626853
        ]
      },
      "properties": {
        "fid": 138,
        "point_uid": "SB-PPR-005",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Kayu Tanam",
        "desa_kel": "Anduriang",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260913122932447.jpg",
            "filename": "flood-hwm-survey_20260913122932447.jpg",
            "original_filename": "flood-hwm-survey_20260913122932447.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260913122932447.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260913122932447.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.352655,
        "lat": -0.626853
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.341818,
          -0.633532
        ]
      },
      "properties": {
        "fid": 139,
        "point_uid": "SB-PPR-006",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Kayu Tanam",
        "desa_kel": "Anduriang",
        "is_flooded": true,
        "water_depth_cm": 64.0,
        "depth_label": "64 cm (0.64 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260913124332102.jpg",
            "filename": "flood-hwm-survey_20260913124332102.jpg",
            "original_filename": "flood-hwm-survey_20260913124332102.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260913124332102.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260913124332102.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.341818,
        "lat": -0.633532
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.342372,
          -0.632106
        ]
      },
      "properties": {
        "fid": 140,
        "point_uid": "SB-PPR-007",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Kayu Tanam",
        "desa_kel": "Anduriang",
        "is_flooded": true,
        "water_depth_cm": 88.0,
        "depth_label": "88 cm (0.88 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260913125634458.jpg",
            "filename": "flood-hwm-survey_20260913125634458.jpg",
            "original_filename": "flood-hwm-survey_20260913125634458.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260913125634458.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260913125634458.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.342372,
        "lat": -0.632106
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.335845,
          -0.632148
        ]
      },
      "properties": {
        "fid": 141,
        "point_uid": "SB-PPR-008",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Lubuk Alung",
        "desa_kel": "Pasie Laweh Lubuk Alung",
        "is_flooded": true,
        "water_depth_cm": 197.0,
        "depth_label": "197 cm (1.97 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260913125944765.jpg",
            "filename": "flood-hwm-survey_20260913125944765.jpg",
            "original_filename": "flood-hwm-survey_20260913125944765.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260913125944765.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260913125944765.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.335845,
        "lat": -0.632148
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.339494,
          -0.612505
        ]
      },
      "properties": {
        "fid": 142,
        "point_uid": "SB-PPR-009",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Kayu Tanam",
        "desa_kel": "Anduriang",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Tidak Tercatat",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Tidak Tercatat",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "not_recorded",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.339494,
        "lat": -0.612505
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.257619,
          -0.558842
        ]
      },
      "properties": {
        "fid": 143,
        "point_uid": "SB-PPR-010",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Patamuan",
        "desa_kel": "Kampuang Tanjuang Koto Mambang Sungai Durian",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-09-26",
        "interviewee_role": "Ketua Adat atau Tokoh Masyarakat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260926114529026.jpg",
            "filename": "flood-hwm-survey_20260926114529026.jpg",
            "original_filename": "flood-hwm-survey_20260926114529026.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260926114529026.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260926114529026.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.257619,
        "lat": -0.558842
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.256372,
          -0.557261
        ]
      },
      "properties": {
        "fid": 144,
        "point_uid": "SB-PPR-011",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Patamuan",
        "desa_kel": "Kampuang Tanjuang Koto Mambang Sungai Durian",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Ketua Adat atau Tokoh Masyarakat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260926120551158.jpg",
            "filename": "flood-hwm-survey_20260926120551158.jpg",
            "original_filename": "flood-hwm-survey_20260926120551158.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260926120551158.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260926120551158.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.256372,
        "lat": -0.557261
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.217809,
          -0.587817
        ]
      },
      "properties": {
        "fid": 145,
        "point_uid": "SB-PPR-012",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Vii Koto Sungai Sarik",
        "desa_kel": "Lareh Nan Panjang Sungai Sariak",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260926122949542.jpg",
            "filename": "flood-hwm-survey_20260926122949542.jpg",
            "original_filename": "flood-hwm-survey_20260926122949542.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260926122949542.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260926122949542.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.217809,
        "lat": -0.587817
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.250914,
          -0.630969
        ]
      },
      "properties": {
        "fid": 146,
        "point_uid": "SB-PPR-013",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Enam Lingkung",
        "desa_kel": "Pakandangan",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Ketua Adat atau Tokoh Masyarakat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260926130158440.jpg",
            "filename": "flood-hwm-survey_20260926130158440.jpg",
            "original_filename": "flood-hwm-survey_20260926130158440.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260926130158440.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260926130158440.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.250914,
        "lat": -0.630969
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.236862,
          -0.630122
        ]
      },
      "properties": {
        "fid": 147,
        "point_uid": "SB-PPR-014",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Enam Lingkung",
        "desa_kel": "Koto Tinggi",
        "is_flooded": true,
        "water_depth_cm": 130.0,
        "depth_label": "130 cm (1.30 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260928113350311.jpg",
            "filename": "flood-hwm-survey_20260928113350311.jpg",
            "original_filename": "flood-hwm-survey_20260928113350311.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260928113350311.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260928113350311.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.236862,
        "lat": -0.630122
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.236547,
          -0.630711
        ]
      },
      "properties": {
        "fid": 148,
        "point_uid": "SB-PPR-015",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Enam Lingkung",
        "desa_kel": "Koto Tinggi",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260928114159040.jpg",
            "filename": "flood-hwm-survey_20260928114159040.jpg",
            "original_filename": "flood-hwm-survey_20260928114159040.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260928114159040.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260928114159040.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.236547,
        "lat": -0.630711
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.236141,
          -0.629878
        ]
      },
      "properties": {
        "fid": 149,
        "point_uid": "SB-PPR-016",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Enam Lingkung",
        "desa_kel": "Koto Tinggi",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-28",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260928114516175.jpg",
            "filename": "flood-hwm-survey_20260928114516175.jpg",
            "original_filename": "flood-hwm-survey_20260928114516175.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260928114516175.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260928114516175.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.236141,
        "lat": -0.629878
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.252882,
          -0.616382
        ]
      },
      "properties": {
        "fid": 150,
        "point_uid": "SB-PPR-017",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Enam Lingkung",
        "desa_kel": "Toboh Ketek",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260928120512190.jpg",
            "filename": "flood-hwm-survey_20260928120512190.jpg",
            "original_filename": "flood-hwm-survey_20260928120512190.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260928120512190.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260928120512190.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.252882,
        "lat": -0.616382
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.279775,
          -0.601795
        ]
      },
      "properties": {
        "fid": 151,
        "point_uid": "SB-PPR-018",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "2 X 11 Enam Lingkuang",
        "desa_kel": "Lubuk Pandan",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260928123109866.jpg",
            "filename": "flood-hwm-survey_20260928123109866.jpg",
            "original_filename": "flood-hwm-survey_20260928123109866.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260928123109866.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260928123109866.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.279775,
        "lat": -0.601795
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.30444,
          -0.747241
        ]
      },
      "properties": {
        "fid": 152,
        "point_uid": "SB-PPR-019",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Batang Anai",
        "desa_kel": "Sungai Buluah Barat",
        "is_flooded": true,
        "water_depth_cm": 160.0,
        "depth_label": "160 cm (1.60 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-24",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260911114018573.jpg",
            "filename": "flood-hwm-survey_20260911114018573.jpg",
            "original_filename": "flood-hwm-survey_20260911114018573.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260911114018573.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260911114018573.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.30444,
        "lat": -0.747241
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.09158,
          -0.555496
        ]
      },
      "properties": {
        "fid": 153,
        "point_uid": "SB-PPR-021",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Sungai Limau",
        "desa_kel": "Pilubang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-09-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260912112912467.jpg",
            "filename": "flood-hwm-survey_20260912112912467.jpg",
            "original_filename": "flood-hwm-survey_20260912112912467.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260912112912467.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260912112912467.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.09158,
        "lat": -0.555496
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.059675,
          -0.521864
        ]
      },
      "properties": {
        "fid": 154,
        "point_uid": "SB-PPR-023",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Sungai Limau",
        "desa_kel": "Kuranji Hilir",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-08-28",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260912122055248.jpg",
            "filename": "flood-hwm-survey_20260912122055248.jpg",
            "original_filename": "flood-hwm-survey_20260912122055248.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260912122055248.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260912122055248.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.059675,
        "lat": -0.521864
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.206475,
          -0.684849
        ]
      },
      "properties": {
        "fid": 155,
        "point_uid": "SB-PPR-024",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Ulakan Tapakih",
        "desa_kel": "Kampuang Gelapuang Ulakan",
        "is_flooded": true,
        "water_depth_cm": 60.0,
        "depth_label": "60 cm (0.60 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-23",
        "interviewee_role": "Sekretaris Desa / Kelurahan",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.206475,
        "lat": -0.684849
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.202983,
          -0.713795
        ]
      },
      "properties": {
        "fid": 156,
        "point_uid": "SB-PPR-025",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Ulakan Tapakih",
        "desa_kel": "Seulayat Ulakan",
        "is_flooded": true,
        "water_depth_cm": 160.0,
        "depth_label": "160 cm (1.60 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-20",
        "interviewee_role": "Sekretaris Desa / Kelurahan",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.202983,
        "lat": -0.713795
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.207532,
          -0.703484
        ]
      },
      "properties": {
        "fid": 157,
        "point_uid": "SB-PPR-026",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Ulakan Tapakih",
        "desa_kel": "Seulayat Ulakan",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-20",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260914115727938.jpg",
            "filename": "flood-hwm-survey_20260914115727938.jpg",
            "original_filename": "flood-hwm-survey_20260914115727938.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260914115727938.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260914115727938.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.207532,
        "lat": -0.703484
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.20269,
          -0.699817
        ]
      },
      "properties": {
        "fid": 158,
        "point_uid": "SB-PPR-027",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Ulakan Tapakih",
        "desa_kel": "Ulakan",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 160.0,
        "duration_label": "160 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-20",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.20269,
        "lat": -0.699817
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.246817,
          -0.752123
        ]
      },
      "properties": {
        "fid": 159,
        "point_uid": "SB-PPR-028",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Batang Anai",
        "desa_kel": "Katapiang",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260914140236479.jpg",
            "filename": "flood-hwm-survey_20260914140236479.jpg",
            "original_filename": "flood-hwm-survey_20260914140236479.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260914140236479.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260914140236479.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.246817,
        "lat": -0.752123
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.177189,
          -0.624229
        ]
      },
      "properties": {
        "fid": 160,
        "point_uid": "SB-PPR-030",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Nan Sabaris",
        "desa_kel": "Kurai Taji",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-23",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260915100927089.jpg",
            "filename": "flood-hwm-survey_20260915100927089.jpg",
            "original_filename": "flood-hwm-survey_20260915100927089.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260915100927089.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260915100927089.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.177189,
        "lat": -0.624229
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.177198,
          -0.632598
        ]
      },
      "properties": {
        "fid": 161,
        "point_uid": "SB-PPR-031",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Nan Sabaris",
        "desa_kel": "Kurai Taji",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260915110640592.jpg",
            "filename": "flood-hwm-survey_20260915110640592.jpg",
            "original_filename": "flood-hwm-survey_20260915110640592.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260915110640592.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260915110640592.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.177198,
        "lat": -0.632598
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.181349,
          -0.603799
        ]
      },
      "properties": {
        "fid": 162,
        "point_uid": "SB-PPR-032",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Vii Koto Sungai Sarik",
        "desa_kel": "Balah Aie",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2025-11-23",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260915114123134.jpg",
            "filename": "flood-hwm-survey_20260915114123134.jpg",
            "original_filename": "flood-hwm-survey_20260915114123134.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260915114123134.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260915114123134.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.181349,
        "lat": -0.603799
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.167965,
          -0.664644
        ]
      },
      "properties": {
        "fid": 163,
        "point_uid": "SB-PPR-033",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Nan Sabaris",
        "desa_kel": "Sunua Tengah",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-23",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260915135001413.jpg",
            "filename": "flood-hwm-survey_20260915135001413.jpg",
            "original_filename": "flood-hwm-survey_20260915135001413.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260915135001413.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260915135001413.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.167965,
        "lat": -0.664644
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.296412,
          -0.702289
        ]
      },
      "properties": {
        "fid": 164,
        "point_uid": "SB-PPR-034",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Lubuk Alung",
        "desa_kel": "Nagari Balah Hilia Lubuk Alung",
        "is_flooded": true,
        "water_depth_cm": 140.0,
        "depth_label": "140 cm (1.40 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260911132545434.jpg",
            "filename": "flood-hwm-survey_20260911132545434.jpg",
            "original_filename": "flood-hwm-survey_20260911132545434.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260911132545434.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260911132545434.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.296412,
        "lat": -0.702289
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.13767,
          -0.497874
        ]
      },
      "properties": {
        "fid": 165,
        "point_uid": "SB-PPR-036",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "V Koto Kampung Dalam",
        "desa_kel": "Sikucua",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-26",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.13767,
        "lat": -0.497874
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.202518,
          -0.685593
        ]
      },
      "properties": {
        "fid": 166,
        "point_uid": "SB-PPR-038",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Ulakan Tapakih",
        "desa_kel": "Ulakan",
        "is_flooded": true,
        "water_depth_cm": 140.0,
        "depth_label": "140 cm (1.40 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260914102310418.jpg",
            "filename": "flood-hwm-survey_20260914102310418.jpg",
            "original_filename": "flood-hwm-survey_20260914102310418.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260914102310418.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260914102310418.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.202518,
        "lat": -0.685593
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.206614,
          -0.706232
        ]
      },
      "properties": {
        "fid": 167,
        "point_uid": "SB-PPR-039",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Ulakan Tapakih",
        "desa_kel": "Seulayat Ulakan",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.206614,
        "lat": -0.706232
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.252289,
          -0.746817
        ]
      },
      "properties": {
        "fid": 168,
        "point_uid": "SB-PPR-041",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Batang Anai",
        "desa_kel": "Katapiang",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260914140113802.jpg",
            "filename": "flood-hwm-survey_20260914140113802.jpg",
            "original_filename": "flood-hwm-survey_20260914140113802.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260914140113802.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260914140113802.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.252289,
        "lat": -0.746817
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.178089,
          -0.684804
        ]
      },
      "properties": {
        "fid": 169,
        "point_uid": "SB-PPR-042",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Ulakan Tapakih",
        "desa_kel": "Manggopoh Palak Gadang Ulakan",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260914142926500.jpg",
            "filename": "flood-hwm-survey_20260914142926500.jpg",
            "original_filename": "flood-hwm-survey_20260914142926500.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260914142926500.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260914142926500.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.178089,
        "lat": -0.684804
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.18409,
          -0.692654
        ]
      },
      "properties": {
        "fid": 170,
        "point_uid": "SB-PPR-043",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Ulakan Tapakih",
        "desa_kel": "Manggopoh Palak Gadang Ulakan",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 72.0,
        "duration_label": "72 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Padang_Pariaman/flood-hwm-survey_20260914144148762.jpg",
            "filename": "flood-hwm-survey_20260914144148762.jpg",
            "original_filename": "flood-hwm-survey_20260914144148762.jpg",
            "path": "photos/hd/Padang_Pariaman/flood-hwm-survey_20260914144148762.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/flood-hwm-survey_20260914144148762.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.18409,
        "lat": -0.692654
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.274251,
          -0.672222
        ]
      },
      "properties": {
        "fid": 171,
        "point_uid": "SB-PPR-044",
        "kab_kota": "Padang Pariaman",
        "kab_slug": "Padang_Pariaman",
        "kecamatan": "Sintuak Toboh Gadang",
        "desa_kel": "Sintuak",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Tidak Tercatat",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Padang_Pariaman/JPEG_20261201003453327.jpg",
            "filename": "JPEG_20261201003453327.jpg",
            "original_filename": "JPEG_20261201003453327.jpg",
            "path": "photos/hd/Padang_Pariaman/JPEG_20261201003453327.jpg",
            "thumb": "photos/thumbs/Padang_Pariaman/JPEG_20261201003453327.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.274251,
        "lat": -0.672222
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.942492,
          0.377416
        ]
      },
      "properties": {
        "fid": 172,
        "point_uid": "SB-PSM-001",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Duo Koto",
        "desa_kel": "Simpang Tonang",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 5.0,
        "duration_label": "5 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-09-01",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261127100555306.jpg",
            "filename": "flood-hwm-survey_20261127100555306.jpg",
            "original_filename": "flood-hwm-survey_20261127100555306.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261127100555306.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261127100555306.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.942492,
        "lat": 0.377416
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.939857,
          0.385907
        ]
      },
      "properties": {
        "fid": 173,
        "point_uid": "SB-PSM-002",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Duo Koto",
        "desa_kel": "Simpang Tonang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 5.0,
        "duration_label": "5 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-09-09",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261127105236832.jpg",
            "filename": "flood-hwm-survey_20261127105236832.jpg",
            "original_filename": "flood-hwm-survey_20261127105236832.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261127105236832.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261127105236832.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.939857,
        "lat": 0.385907
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.945095,
          0.374974
        ]
      },
      "properties": {
        "fid": 174,
        "point_uid": "SB-PSM-003",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Duo Koto",
        "desa_kel": "Simpang Tonang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 5.0,
        "duration_label": "5 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-09-09",
        "interviewee_role": "Kepala Desa / Lurah",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261127111237541.jpg",
            "filename": "flood-hwm-survey_20261127111237541.jpg",
            "original_filename": "flood-hwm-survey_20261127111237541.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261127111237541.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261127111237541.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.945095,
        "lat": 0.374974
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.068059,
          0.498538
        ]
      },
      "properties": {
        "fid": 175,
        "point_uid": "SB-PSM-004",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Rao Selatan",
        "desa_kel": "Tanjung Betung",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-11",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261204080052448.jpg",
            "filename": "flood-hwm-survey_20261204080052448.jpg",
            "original_filename": "flood-hwm-survey_20261204080052448.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261204080052448.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261204080052448.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.068059,
        "lat": 0.498538
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.068791,
          0.499982
        ]
      },
      "properties": {
        "fid": 176,
        "point_uid": "SB-PSM-005",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Rao Selatan",
        "desa_kel": "Tanjung Betung",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-11",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261204075956470.jpg",
            "filename": "flood-hwm-survey_20261204075956470.jpg",
            "original_filename": "flood-hwm-survey_20261204075956470.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261204075956470.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261204075956470.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.068791,
        "lat": 0.499982
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.069973,
          0.502287
        ]
      },
      "properties": {
        "fid": 177,
        "point_uid": "SB-PSM-006",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Rao Selatan",
        "desa_kel": "Tanjung Betung",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-11",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261204075916415.jpg",
            "filename": "flood-hwm-survey_20261204075916415.jpg",
            "original_filename": "flood-hwm-survey_20261204075916415.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261204075916415.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261204075916415.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.069973,
        "lat": 0.502287
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.070349,
          0.503642
        ]
      },
      "properties": {
        "fid": 178,
        "point_uid": "SB-PSM-007",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Rao Selatan",
        "desa_kel": "Tanjung Betung",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-11",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261204075816901.jpg",
            "filename": "flood-hwm-survey_20261204075816901.jpg",
            "original_filename": "flood-hwm-survey_20261204075816901.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261204075816901.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261204075816901.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.070349,
        "lat": 0.503642
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.071177,
          0.504021
        ]
      },
      "properties": {
        "fid": 179,
        "point_uid": "SB-PSM-008",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Rao Selatan",
        "desa_kel": "Tanjung Betung",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-11",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261127150854160.jpg",
            "filename": "flood-hwm-survey_20261127150854160.jpg",
            "original_filename": "flood-hwm-survey_20261127150854160.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261127150854160.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261127150854160.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.071177,
        "lat": 0.504021
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.930599,
          0.396633
        ]
      },
      "properties": {
        "fid": 180,
        "point_uid": "SB-PSM-009",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Duo Koto",
        "desa_kel": "Simpang Tonang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-09-09",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 99.930599,
        "lat": 0.396633
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.079631,
          0.432281
        ]
      },
      "properties": {
        "fid": 181,
        "point_uid": "SB-PSM-010",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Panti",
        "desa_kel": "Panti Timur",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 168.0,
        "duration_label": "168 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-12",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261127161429311.jpg",
            "filename": "flood-hwm-survey_20261127161429311.jpg",
            "original_filename": "flood-hwm-survey_20261127161429311.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261127161429311.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261127161429311.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.079631,
        "lat": 0.432281
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.115459,
          0.380021
        ]
      },
      "properties": {
        "fid": 182,
        "point_uid": "SB-PSM-011",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Panti",
        "desa_kel": "Panti Timur",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2016-10-12",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261127164012494.jpg",
            "filename": "flood-hwm-survey_20261127164012494.jpg",
            "original_filename": "flood-hwm-survey_20261127164012494.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261127164012494.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261127164012494.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.115459,
        "lat": 0.380021
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.115796,
          0.368104
        ]
      },
      "properties": {
        "fid": 183,
        "point_uid": "SB-PSM-012",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Panti",
        "desa_kel": "Panti Timur",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2013-08-14",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261127170306408.jpg",
            "filename": "flood-hwm-survey_20261127170306408.jpg",
            "original_filename": "flood-hwm-survey_20261127170306408.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261127170306408.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261127170306408.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.115796,
        "lat": 0.368104
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.120024,
          0.248387
        ]
      },
      "properties": {
        "fid": 184,
        "point_uid": "SB-PSM-013",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Lubuk Sikaping",
        "desa_kel": "Sundata",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-10",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261127174932488.jpg",
            "filename": "flood-hwm-survey_20261127174932488.jpg",
            "original_filename": "flood-hwm-survey_20261127174932488.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261127174932488.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261127174932488.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.120024,
        "lat": 0.248387
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.17345,
          0.12495
        ]
      },
      "properties": {
        "fid": 185,
        "point_uid": "SB-PSM-014",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Lubuk Sikaping",
        "desa_kel": "Durian Tinggi",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-11",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128084152784.jpg",
            "filename": "flood-hwm-survey_20261128084152784.jpg",
            "original_filename": "flood-hwm-survey_20261128084152784.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128084152784.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128084152784.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.17345,
        "lat": 0.12495
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.160543,
          0.119871
        ]
      },
      "properties": {
        "fid": 186,
        "point_uid": "SB-PSM-015",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Lubuk Sikaping",
        "desa_kel": "Jambak",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-12",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128090105593.jpg",
            "filename": "flood-hwm-survey_20261128090105593.jpg",
            "original_filename": "flood-hwm-survey_20261128090105593.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128090105593.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128090105593.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.160543,
        "lat": 0.119871
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.160745,
          0.141619
        ]
      },
      "properties": {
        "fid": 187,
        "point_uid": "SB-PSM-016",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Lubuk Sikaping",
        "desa_kel": "Aia Manggih",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-11-12",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128092123656.jpg",
            "filename": "flood-hwm-survey_20261128092123656.jpg",
            "original_filename": "flood-hwm-survey_20261128092123656.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128092123656.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128092123656.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.160745,
        "lat": 0.141619
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.139193,
          0.163936
        ]
      },
      "properties": {
        "fid": 188,
        "point_uid": "SB-PSM-017",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Lubuk Sikaping",
        "desa_kel": "Aia Manggih",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2015-11-18",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128093754469.jpg",
            "filename": "flood-hwm-survey_20261128093754469.jpg",
            "original_filename": "flood-hwm-survey_20261128093754469.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128093754469.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128093754469.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.139193,
        "lat": 0.163936
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.177931,
          0.123999
        ]
      },
      "properties": {
        "fid": 189,
        "point_uid": "SB-PSM-018",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Lubuk Sikaping",
        "desa_kel": "Durian Tinggi",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-11",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128101644806.jpg",
            "filename": "flood-hwm-survey_20261128101644806.jpg",
            "original_filename": "flood-hwm-survey_20261128101644806.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128101644806.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128101644806.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.177931,
        "lat": 0.123999
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.224724,
          0.026496
        ]
      },
      "properties": {
        "fid": 190,
        "point_uid": "SB-PSM-019",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Bonjol",
        "desa_kel": "Ganggo Mudiak",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-11",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128104231503.jpg",
            "filename": "flood-hwm-survey_20261128104231503.jpg",
            "original_filename": "flood-hwm-survey_20261128104231503.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128104231503.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128104231503.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.224724,
        "lat": 0.026496
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.218132,
          0.00122
        ]
      },
      "properties": {
        "fid": 191,
        "point_uid": "SB-PSM-020",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Bonjol",
        "desa_kel": "Ganggo Mudiak",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128111455727.jpg",
            "filename": "flood-hwm-survey_20261128111455727.jpg",
            "original_filename": "flood-hwm-survey_20261128111455727.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128111455727.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128111455727.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.218132,
        "lat": 0.00122
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.222654,
          0.002553
        ]
      },
      "properties": {
        "fid": 192,
        "point_uid": "SB-PSM-021",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Bonjol",
        "desa_kel": "Ganggo Mudiak",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-09-16",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128112734880.jpg",
            "filename": "flood-hwm-survey_20261128112734880.jpg",
            "original_filename": "flood-hwm-survey_20261128112734880.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128112734880.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128112734880.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.222654,
        "lat": 0.002553
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.20947,
          -0.062335
        ]
      },
      "properties": {
        "fid": 193,
        "point_uid": "SB-PSM-022",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Bonjol",
        "desa_kel": "Limo Koto",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2023-08-16",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128120039601.jpg",
            "filename": "flood-hwm-survey_20261128120039601.jpg",
            "original_filename": "flood-hwm-survey_20261128120039601.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128120039601.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128120039601.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.20947,
        "lat": -0.062335
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.196201,
          -0.056769
        ]
      },
      "properties": {
        "fid": 194,
        "point_uid": "SB-PSM-023",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Bonjol",
        "desa_kel": "Koto Kaciak",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-12",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128130808362.jpg",
            "filename": "flood-hwm-survey_20261128130808362.jpg",
            "original_filename": "flood-hwm-survey_20261128130808362.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128130808362.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128130808362.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.196201,
        "lat": -0.056769
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.183626,
          -0.030644
        ]
      },
      "properties": {
        "fid": 195,
        "point_uid": "SB-PSM-024",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Simpang Alahan Mati",
        "desa_kel": "Alahan Mati",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-11",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128132536652.jpg",
            "filename": "flood-hwm-survey_20261128132536652.jpg",
            "original_filename": "flood-hwm-survey_20261128132536652.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128132536652.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128132536652.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.183626,
        "lat": -0.030644
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.145803,
          0.009194
        ]
      },
      "properties": {
        "fid": 196,
        "point_uid": "SB-PSM-025",
        "kab_kota": "Pasaman",
        "kab_slug": "Pasaman",
        "kecamatan": "Simpang Alahan Mati",
        "desa_kel": "Simpang",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Pasaman/flood-hwm-survey_20261128142326207.jpg",
            "filename": "flood-hwm-survey_20261128142326207.jpg",
            "original_filename": "flood-hwm-survey_20261128142326207.jpg",
            "path": "photos/hd/Pasaman/flood-hwm-survey_20261128142326207.jpg",
            "thumb": "photos/thumbs/Pasaman/flood-hwm-survey_20261128142326207.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.145803,
        "lat": 0.009194
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.942481,
          -0.117841
        ]
      },
      "properties": {
        "fid": 197,
        "point_uid": "SB-PSB-001",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Kinali",
        "desa_kel": "Kinali",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 25.0,
        "duration_label": "25 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-11-27",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208060305725.jpg",
            "filename": "JPEG_20261208060305725.jpg",
            "original_filename": "JPEG_20261208060305725.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208060305725.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208060305725.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.942481,
        "lat": -0.117841
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.380472,
          0.443483
        ]
      },
      "properties": {
        "fid": 198,
        "point_uid": "SB-PSB-002",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Ranah Batahan",
        "desa_kel": "Batahan",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 18.0,
        "duration_label": "18 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208061051138.jpg",
            "filename": "JPEG_20261208061051138.jpg",
            "original_filename": "JPEG_20261208061051138.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208061051138.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208061051138.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.380472,
        "lat": 0.443483
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.380845,
          0.443012
        ]
      },
      "properties": {
        "fid": 199,
        "point_uid": "SB-PSB-003",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Ranah Batahan",
        "desa_kel": "Batahan",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 18.0,
        "duration_label": "18 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208061238402.jpg",
            "filename": "JPEG_20261208061238402.jpg",
            "original_filename": "JPEG_20261208061238402.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208061238402.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208061238402.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.380845,
        "lat": 0.443012
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.390147,
          0.406714
        ]
      },
      "properties": {
        "fid": 200,
        "point_uid": "SB-PSB-004",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Ranah Batahan",
        "desa_kel": "Batahan",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 5.0,
        "duration_label": "5 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-12",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208061439419.jpg",
            "filename": "JPEG_20261208061439419.jpg",
            "original_filename": "JPEG_20261208061439419.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208061439419.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208061439419.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.390147,
        "lat": 0.406714
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.38209,
          0.44027
        ]
      },
      "properties": {
        "fid": 201,
        "point_uid": "SB-PSB-005",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Ranah Batahan",
        "desa_kel": "Batahan",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208061823245.jpg",
            "filename": "JPEG_20261208061823245.jpg",
            "original_filename": "JPEG_20261208061823245.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208061823245.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208061823245.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.38209,
        "lat": 0.44027
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.370062,
          0.215049
        ]
      },
      "properties": {
        "fid": 202,
        "point_uid": "SB-PSB-006",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Beremas",
        "desa_kel": "Aia Bangih",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208062351274.jpg",
            "filename": "JPEG_20261208062351274.jpg",
            "original_filename": "JPEG_20261208062351274.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208062351274.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208062351274.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.370062,
        "lat": 0.215049
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.380327,
          0.199157
        ]
      },
      "properties": {
        "fid": 203,
        "point_uid": "SB-PSB-007",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Beremas",
        "desa_kel": "Aia Bangih",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208062617957.jpg",
            "filename": "JPEG_20261208062617957.jpg",
            "original_filename": "JPEG_20261208062617957.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208062617957.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208062617957.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.380327,
        "lat": 0.199157
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.37993,
          0.20102
        ]
      },
      "properties": {
        "fid": 204,
        "point_uid": "SB-PSB-008",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Beremas",
        "desa_kel": "Aia Bangih",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208062729746.jpg",
            "filename": "JPEG_20261208062729746.jpg",
            "original_filename": "JPEG_20261208062729746.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208062729746.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208062729746.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.37993,
        "lat": 0.20102
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.389646,
          0.20368
        ]
      },
      "properties": {
        "fid": 205,
        "point_uid": "SB-PSB-009",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Beremas",
        "desa_kel": "Aia Bangih",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208062924833.jpg",
            "filename": "JPEG_20261208062924833.jpg",
            "original_filename": "JPEG_20261208062924833.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208062924833.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208062924833.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.389646,
        "lat": 0.20368
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.395378,
          0.212618
        ]
      },
      "properties": {
        "fid": 206,
        "point_uid": "SB-PSB-010",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Beremas",
        "desa_kel": "Aia Bangih",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208063130956.jpg",
            "filename": "JPEG_20261208063130956.jpg",
            "original_filename": "JPEG_20261208063130956.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208063130956.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208063130956.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.395378,
        "lat": 0.212618
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.413739,
          0.214642
        ]
      },
      "properties": {
        "fid": 207,
        "point_uid": "SB-PSB-011",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Beremas",
        "desa_kel": "Aia Bangih",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208063322878.jpg",
            "filename": "JPEG_20261208063322878.jpg",
            "original_filename": "JPEG_20261208063322878.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208063322878.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208063322878.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.413739,
        "lat": 0.214642
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.538633,
          0.283623
        ]
      },
      "properties": {
        "fid": 208,
        "point_uid": "SB-PSB-012",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Lembah Melintang",
        "desa_kel": "Ujung Gading",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208063624832.jpg",
            "filename": "JPEG_20261208063624832.jpg",
            "original_filename": "JPEG_20261208063624832.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208063624832.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208063624832.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.538633,
        "lat": 0.283623
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.584738,
          0.252046
        ]
      },
      "properties": {
        "fid": 209,
        "point_uid": "SB-PSB-013",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Lembah Melintang",
        "desa_kel": "Ujung Gading",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208064016867.jpg",
            "filename": "JPEG_20261208064016867.jpg",
            "original_filename": "JPEG_20261208064016867.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208064016867.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208064016867.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.584738,
        "lat": 0.252046
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.630354,
          0.218465
        ]
      },
      "properties": {
        "fid": 210,
        "point_uid": "SB-PSB-014",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Aur",
        "desa_kel": "Sungai Aua",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Puing tersangkut di pagar/pohon",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208064343785.jpg",
            "filename": "JPEG_20261208064343785.jpg",
            "original_filename": "JPEG_20261208064343785.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208064343785.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208064343785.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.630354,
        "lat": 0.218465
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.641303,
          0.215407
        ]
      },
      "properties": {
        "fid": 211,
        "point_uid": "SB-PSB-015",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Aur",
        "desa_kel": "Sungai Aua",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Puing tersangkut di pagar/pohon",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208064503424.jpg",
            "filename": "JPEG_20261208064503424.jpg",
            "original_filename": "JPEG_20261208064503424.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208064503424.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208064503424.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.641303,
        "lat": 0.215407
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.767136,
          0.180399
        ]
      },
      "properties": {
        "fid": 212,
        "point_uid": "SB-PSB-016",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Pasaman",
        "desa_kel": "Aia Gadang",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208064723379.jpg",
            "filename": "JPEG_20261208064723379.jpg",
            "original_filename": "JPEG_20261208064723379.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208064723379.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208064723379.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.767136,
        "lat": 0.180399
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.774262,
          0.212851
        ]
      },
      "properties": {
        "fid": 213,
        "point_uid": "SB-PSB-017",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Gunung Tuleh",
        "desa_kel": "Muaro Kiawai",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208065052826.jpg",
            "filename": "JPEG_20261208065052826.jpg",
            "original_filename": "JPEG_20261208065052826.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208065052826.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208065052826.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.774262,
        "lat": 0.212851
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.775037,
          0.174018
        ]
      },
      "properties": {
        "fid": 214,
        "point_uid": "SB-PSB-018",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Pasaman",
        "desa_kel": "Aia Gadang",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208065215251.jpg",
            "filename": "JPEG_20261208065215251.jpg",
            "original_filename": "JPEG_20261208065215251.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208065215251.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208065215251.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.775037,
        "lat": 0.174018
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.374822,
          0.211397
        ]
      },
      "properties": {
        "fid": 215,
        "point_uid": "SB-PSB-019",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sungai Beremas",
        "desa_kel": "Aia Bangih",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208065359841.jpg",
            "filename": "JPEG_20261208065359841.jpg",
            "original_filename": "JPEG_20261208065359841.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208065359841.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208065359841.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.374822,
        "lat": 0.211397
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.984954,
          0.240198
        ]
      },
      "properties": {
        "fid": 216,
        "point_uid": "SB-PSB-020",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Talamau",
        "desa_kel": "Sinuruik",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208065924348.jpg",
            "filename": "JPEG_20261208065924348.jpg",
            "original_filename": "JPEG_20261208065924348.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208065924348.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208065924348.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.984954,
        "lat": 0.240198
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.980871,
          0.241475
        ]
      },
      "properties": {
        "fid": 217,
        "point_uid": "SB-PSB-021",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Talamau",
        "desa_kel": "Sinuruik",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208070057386.jpg",
            "filename": "JPEG_20261208070057386.jpg",
            "original_filename": "JPEG_20261208070057386.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208070057386.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208070057386.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.980871,
        "lat": 0.241475
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.97738,
          0.247968
        ]
      },
      "properties": {
        "fid": 218,
        "point_uid": "SB-PSB-022",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Talamau",
        "desa_kel": "Sinuruik",
        "is_flooded": true,
        "water_depth_cm": 75.0,
        "depth_label": "75 cm (0.75 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208070211697.jpg",
            "filename": "JPEG_20261208070211697.jpg",
            "original_filename": "JPEG_20261208070211697.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208070211697.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208070211697.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.97738,
        "lat": 0.247968
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.966812,
          0.240435
        ]
      },
      "properties": {
        "fid": 219,
        "point_uid": "SB-PSB-023",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Talamau",
        "desa_kel": "Sinuruik",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 5.0,
        "duration_label": "5 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208070342571.jpg",
            "filename": "JPEG_20261208070342571.jpg",
            "original_filename": "JPEG_20261208070342571.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208070342571.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208070342571.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.966812,
        "lat": 0.240435
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.971921,
          0.236671
        ]
      },
      "properties": {
        "fid": 220,
        "point_uid": "SB-PSB-024",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Talamau",
        "desa_kel": "Sinuruik",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208070449082.jpg",
            "filename": "JPEG_20261208070449082.jpg",
            "original_filename": "JPEG_20261208070449082.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208070449082.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208070449082.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.971921,
        "lat": 0.236671
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.979312,
          0.230338
        ]
      },
      "properties": {
        "fid": 221,
        "point_uid": "SB-PSB-025",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Talamau",
        "desa_kel": "Sinuruik",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 62.0,
        "duration_label": "62 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208070642313.jpg",
            "filename": "JPEG_20261208070642313.jpg",
            "original_filename": "JPEG_20261208070642313.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208070642313.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208070642313.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.979312,
        "lat": 0.230338
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.946093,
          0.26456
        ]
      },
      "properties": {
        "fid": 222,
        "point_uid": "SB-PSB-026",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Talamau",
        "desa_kel": "Sinuruik",
        "is_flooded": true,
        "water_depth_cm": 60.0,
        "depth_label": "60 cm (0.60 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208070852555.jpg",
            "filename": "JPEG_20261208070852555.jpg",
            "original_filename": "JPEG_20261208070852555.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208070852555.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208070852555.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.946093,
        "lat": 0.26456
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.70213,
          -0.003753
        ]
      },
      "properties": {
        "fid": 223,
        "point_uid": "SB-PSB-027",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sasak Ranah Pasisie",
        "desa_kel": "Sasak",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208071127695.jpg",
            "filename": "JPEG_20261208071127695.jpg",
            "original_filename": "JPEG_20261208071127695.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208071127695.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208071127695.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.70213,
        "lat": -0.003753
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.70948,
          -0.006035
        ]
      },
      "properties": {
        "fid": 224,
        "point_uid": "SB-PSB-028",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sasak Ranah Pasisie",
        "desa_kel": "Sasak",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208071238940.jpg",
            "filename": "JPEG_20261208071238940.jpg",
            "original_filename": "JPEG_20261208071238940.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208071238940.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208071238940.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.70948,
        "lat": -0.006035
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.728298,
          -0.009704
        ]
      },
      "properties": {
        "fid": 225,
        "point_uid": "SB-PSB-029",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sasak Ranah Pasisie",
        "desa_kel": "Sasak",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208071347108.jpg",
            "filename": "JPEG_20261208071347108.jpg",
            "original_filename": "JPEG_20261208071347108.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208071347108.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208071347108.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.728298,
        "lat": -0.009704
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.735975,
          -0.009688
        ]
      },
      "properties": {
        "fid": 226,
        "point_uid": "SB-PSB-030",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sasak Ranah Pasisie",
        "desa_kel": "Sasak",
        "is_flooded": true,
        "water_depth_cm": 25.0,
        "depth_label": "25 cm (0.25 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208071428459.jpg",
            "filename": "JPEG_20261208071428459.jpg",
            "original_filename": "JPEG_20261208071428459.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208071428459.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208071428459.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.735975,
        "lat": -0.009688
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.749885,
          -0.003856
        ]
      },
      "properties": {
        "fid": 227,
        "point_uid": "SB-PSB-031",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Sasak Ranah Pasisie",
        "desa_kel": "Sasak",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Air Laut (Coastal)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208071629584.jpg",
            "filename": "JPEG_20261208071629584.jpg",
            "original_filename": "JPEG_20261208071629584.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208071629584.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208071629584.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.749885,
        "lat": -0.003856
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.774528,
          0.036092
        ]
      },
      "properties": {
        "fid": 228,
        "point_uid": "SB-PSB-032",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Luhak Nan Duo",
        "desa_kel": "Kapa",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208071805384.jpg",
            "filename": "JPEG_20261208071805384.jpg",
            "original_filename": "JPEG_20261208071805384.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208071805384.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208071805384.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.774528,
        "lat": 0.036092
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          99.94254,
          -0.112732
        ]
      },
      "properties": {
        "fid": 229,
        "point_uid": "SB-PSB-033",
        "kab_kota": "Pasaman Barat",
        "kab_slug": "Pasaman_Barat",
        "kecamatan": "Kinali",
        "desa_kel": "Kinali",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pasaman_Barat/JPEG_20261208071926750.jpg",
            "filename": "JPEG_20261208071926750.jpg",
            "original_filename": "JPEG_20261208071926750.jpg",
            "path": "photos/hd/Pasaman_Barat/JPEG_20261208071926750.jpg",
            "thumb": "photos/thumbs/Pasaman_Barat/JPEG_20261208071926750.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 99.94254,
        "lat": -0.112732
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.601437,
          -1.32464
        ]
      },
      "properties": {
        "fid": 230,
        "point_uid": "SB-PSL-001",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Iv Jurai",
        "desa_kel": "Bunga Pasang Salido",
        "is_flooded": true,
        "water_depth_cm": 55.0,
        "depth_label": "55 cm (0.55 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-27",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261126144925962.jpg",
            "filename": "flood-hwm-survey_20261126144925962.jpg",
            "original_filename": "flood-hwm-survey_20261126144925962.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261126144925962.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261126144925962.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.601437,
        "lat": -1.32464
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.580327,
          -1.333227
        ]
      },
      "properties": {
        "fid": 231,
        "point_uid": "SB-PSL-002",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Iv Jurai",
        "desa_kel": "Bunga Pasang Salido",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261126151100180.jpg",
            "filename": "flood-hwm-survey_20261126151100180.jpg",
            "original_filename": "flood-hwm-survey_20261126151100180.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261126151100180.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261126151100180.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.580327,
        "lat": -1.333227
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.555752,
          -1.269377
        ]
      },
      "properties": {
        "fid": 232,
        "point_uid": "SB-PSL-003",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Iv Jurai",
        "desa_kel": "Bukik Kaciak Lumpo",
        "is_flooded": true,
        "water_depth_cm": 90.0,
        "depth_label": "90 cm (0.90 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261126155612182.jpg",
            "filename": "flood-hwm-survey_20261126155612182.jpg",
            "original_filename": "flood-hwm-survey_20261126155612182.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261126155612182.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261126155612182.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.555752,
        "lat": -1.269377
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.563288,
          -1.270045
        ]
      },
      "properties": {
        "fid": 233,
        "point_uid": "SB-PSL-004",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Iv Jurai",
        "desa_kel": "Bukik Kaciak Lumpo",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pesisir_Selatan/WhatsApp Image 2026-12-03 at 13.58.46.jpg",
            "filename": "WhatsApp Image 2026-12-03 at 13.58.46.jpg",
            "original_filename": "WhatsApp Image 2026-12-03 at 13.58.46.jpeg",
            "path": "photos/hd/Pesisir_Selatan/WhatsApp Image 2026-12-03 at 13.58.46.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/WhatsApp Image 2026-12-03 at 13.58.46.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.563288,
        "lat": -1.270045
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.542035,
          -1.273798
        ]
      },
      "properties": {
        "fid": 234,
        "point_uid": "SB-PSL-005",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Bayang",
        "desa_kel": "Gurun Panjang Utara",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261126162602123.jpg",
            "filename": "flood-hwm-survey_20261126162602123.jpg",
            "original_filename": "flood-hwm-survey_20261126162602123.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261126162602123.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261126162602123.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.542035,
        "lat": -1.273798
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.747827,
          -1.666128
        ]
      },
      "properties": {
        "fid": 235,
        "point_uid": "SB-PSL-006",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Lengayang",
        "desa_kel": "Kambang Utara",
        "is_flooded": true,
        "water_depth_cm": 185.0,
        "depth_label": "185 cm (1.85 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261127091339587.jpg",
            "filename": "flood-hwm-survey_20261127091339587.jpg",
            "original_filename": "flood-hwm-survey_20261127091339587.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261127091339587.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261127091339587.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.747827,
        "lat": -1.666128
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.733203,
          -1.670978
        ]
      },
      "properties": {
        "fid": 236,
        "point_uid": "SB-PSL-007",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Lengayang",
        "desa_kel": "Kambang Utara",
        "is_flooded": true,
        "water_depth_cm": 62.0,
        "depth_label": "62 cm (0.62 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261127092610564.jpg",
            "filename": "flood-hwm-survey_20261127092610564.jpg",
            "original_filename": "flood-hwm-survey_20261127092610564.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261127092610564.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261127092610564.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.733203,
        "lat": -1.670978
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.098358,
          -2.146728
        ]
      },
      "properties": {
        "fid": 237,
        "point_uid": "SB-PSL-008",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Ranah Ampek Hulu Tapan",
        "desa_kel": "Binjai Tapan",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261127142828012.jpg",
            "filename": "flood-hwm-survey_20261127142828012.jpg",
            "original_filename": "flood-hwm-survey_20261127142828012.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261127142828012.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261127142828012.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.098358,
        "lat": -2.146728
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.099295,
          -2.151223
        ]
      },
      "properties": {
        "fid": 238,
        "point_uid": "SB-PSL-009",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Ranah Ampek Hulu Tapan",
        "desa_kel": "Kampung Tengah Tapan",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Sekretaris Camat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261127145031281.jpg",
            "filename": "flood-hwm-survey_20261127145031281.jpg",
            "original_filename": "flood-hwm-survey_20261127145031281.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261127145031281.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261127145031281.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.099295,
        "lat": -2.151223
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.099642,
          -2.148318
        ]
      },
      "properties": {
        "fid": 239,
        "point_uid": "SB-PSL-010",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Ranah Ampek Hulu Tapan",
        "desa_kel": "Binjai Tapan",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261127145629213.jpg",
            "filename": "flood-hwm-survey_20261127145629213.jpg",
            "original_filename": "flood-hwm-survey_20261127145629213.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261127145629213.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261127145629213.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.099642,
        "lat": -2.148318
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.114785,
          -2.127415
        ]
      },
      "properties": {
        "fid": 240,
        "point_uid": "SB-PSL-011",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Ranah Ampek Hulu Tapan",
        "desa_kel": "Talang Balarik Tapan",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261127151242460.jpg",
            "filename": "flood-hwm-survey_20261127151242460.jpg",
            "original_filename": "flood-hwm-survey_20261127151242460.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261127151242460.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261127151242460.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.114785,
        "lat": -2.127415
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.113178,
          -2.12892
        ]
      },
      "properties": {
        "fid": 241,
        "point_uid": "SB-PSL-012",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Ranah Ampek Hulu Tapan",
        "desa_kel": "Talang Balarik Tapan",
        "is_flooded": true,
        "water_depth_cm": 65.0,
        "depth_label": "65 cm (0.65 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261127152121299.jpg",
            "filename": "flood-hwm-survey_20261127152121299.jpg",
            "original_filename": "flood-hwm-survey_20261127152121299.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261127152121299.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261127152121299.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.113178,
        "lat": -2.12892
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.504315,
          -1.293438
        ]
      },
      "properties": {
        "fid": 242,
        "point_uid": "SB-PSL-013",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Bayang",
        "desa_kel": "Tanjung Durian Pasar Baru",
        "is_flooded": true,
        "water_depth_cm": 110.0,
        "depth_label": "110 cm (1.10 m)",
        "flood_duration_hrs": 5.0,
        "duration_label": "5 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261128143037678.jpg",
            "filename": "flood-hwm-survey_20261128143037678.jpg",
            "original_filename": "flood-hwm-survey_20261128143037678.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261128143037678.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261128143037678.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.504315,
        "lat": -1.293438
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.506327,
          -1.275472
        ]
      },
      "properties": {
        "fid": 243,
        "point_uid": "SB-PSL-014",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Bayang",
        "desa_kel": "Sawah Laweh Pasar Baru",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-11-24",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261128144908779.jpg",
            "filename": "flood-hwm-survey_20261128144908779.jpg",
            "original_filename": "flood-hwm-survey_20261128144908779.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261128144908779.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261128144908779.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.506327,
        "lat": -1.275472
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.432015,
          -1.19391
        ]
      },
      "properties": {
        "fid": 244,
        "point_uid": "SB-PSL-015",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Koto Xi Tarusan",
        "desa_kel": "Mandeh",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261128162205098.jpg",
            "filename": "flood-hwm-survey_20261128162205098.jpg",
            "original_filename": "flood-hwm-survey_20261128162205098.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261128162205098.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261128162205098.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.432015,
        "lat": -1.19391
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.507213,
          -1.220397
        ]
      },
      "properties": {
        "fid": 245,
        "point_uid": "SB-PSL-016",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Koto Xi Tarusan",
        "desa_kel": "Duku",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261202114058518.jpg",
            "filename": "flood-hwm-survey_20261202114058518.jpg",
            "original_filename": "flood-hwm-survey_20261202114058518.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261202114058518.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261202114058518.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.507213,
        "lat": -1.220397
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.502657,
          -1.21844
        ]
      },
      "properties": {
        "fid": 246,
        "point_uid": "SB-PSL-017",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Koto Xi Tarusan",
        "desa_kel": "Duku",
        "is_flooded": true,
        "water_depth_cm": 90.0,
        "depth_label": "90 cm (0.90 m)",
        "flood_duration_hrs": 9.0,
        "duration_label": "9 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261202120207192.jpg",
            "filename": "flood-hwm-survey_20261202120207192.jpg",
            "original_filename": "flood-hwm-survey_20261202120207192.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261202120207192.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261202120207192.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.502657,
        "lat": -1.21844
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.484617,
          -1.243775
        ]
      },
      "properties": {
        "fid": 247,
        "point_uid": "SB-PSL-018",
        "kab_kota": "Pesisir Selatan",
        "kab_slug": "Pesisir_Selatan",
        "kecamatan": "Koto Xi Tarusan",
        "desa_kel": "Batu Hampar Selatan",
        "is_flooded": true,
        "water_depth_cm": 130.0,
        "depth_label": "130 cm (1.30 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-12-25",
        "interviewee_role": "Ketua Adat atau Tokoh Masyarakat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Pesisir_Selatan/flood-hwm-survey_20261202122034370.jpg",
            "filename": "flood-hwm-survey_20261202122034370.jpg",
            "original_filename": "flood-hwm-survey_20261202122034370.jpg",
            "path": "photos/hd/Pesisir_Selatan/flood-hwm-survey_20261202122034370.jpg",
            "thumb": "photos/thumbs/Pesisir_Selatan/flood-hwm-survey_20261202122034370.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.484617,
        "lat": -1.243775
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.577182,
          -0.703617
        ]
      },
      "properties": {
        "fid": 248,
        "point_uid": "SB-SLK-001",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "X Koto Singkarak",
        "desa_kel": "Saniangbaka",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20261009091417612.jpg",
            "filename": "flood-hwm-survey_20261009091417612.jpg",
            "original_filename": "flood-hwm-survey_20261009091417612.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20261009091417612.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20261009091417612.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.577182,
        "lat": -0.703617
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.557395,
          -0.67384
        ]
      },
      "properties": {
        "fid": 249,
        "point_uid": "SB-SLK-002",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Junjung Sirih",
        "desa_kel": "Muaro Pingai",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20261009093021050.jpg",
            "filename": "flood-hwm-survey_20261009093021050.jpg",
            "original_filename": "flood-hwm-survey_20261009093021050.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20261009093021050.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20261009093021050.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.557395,
        "lat": -0.67384
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.531653,
          -0.656222
        ]
      },
      "properties": {
        "fid": 250,
        "point_uid": "SB-SLK-003",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Junjung Sirih",
        "desa_kel": "Paninggahan",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20261009095434184.jpg",
            "filename": "flood-hwm-survey_20261009095434184.jpg",
            "original_filename": "flood-hwm-survey_20261009095434184.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20261009095434184.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20261009095434184.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.531653,
        "lat": -0.656222
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.602538,
          -0.758917
        ]
      },
      "properties": {
        "fid": 251,
        "point_uid": "SB-SLK-004",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "X Koto Singkarak",
        "desa_kel": "Koto Sani",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20261009103307994.jpg",
            "filename": "flood-hwm-survey_20261009103307994.jpg",
            "original_filename": "flood-hwm-survey_20261009103307994.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20261009103307994.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20261009103307994.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.602538,
        "lat": -0.758917
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.608938,
          -0.75097
        ]
      },
      "properties": {
        "fid": 252,
        "point_uid": "SB-SLK-005",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "X Koto Singkarak",
        "desa_kel": "Koto Sani",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20261009104541179.jpg",
            "filename": "flood-hwm-survey_20261009104541179.jpg",
            "original_filename": "flood-hwm-survey_20261009104541179.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20261009104541179.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20261009104541179.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.608938,
        "lat": -0.75097
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.628042,
          -0.955097
        ]
      },
      "properties": {
        "fid": 253,
        "point_uid": "SB-SLK-006",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Gunung Talang",
        "desa_kel": "Batang Barus",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20261011093731209.jpg",
            "filename": "flood-hwm-survey_20261011093731209.jpg",
            "original_filename": "flood-hwm-survey_20261011093731209.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20261011093731209.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20261011093731209.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.628042,
        "lat": -0.955097
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.621307,
          -0.953267
        ]
      },
      "properties": {
        "fid": 254,
        "point_uid": "SB-SLK-007",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Gunung Talang",
        "desa_kel": "Batang Barus",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20261011095457681.jpg",
            "filename": "flood-hwm-survey_20261011095457681.jpg",
            "original_filename": "flood-hwm-survey_20261011095457681.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20261011095457681.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20261011095457681.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.621307,
        "lat": -0.953267
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.612215,
          -0.949275
        ]
      },
      "properties": {
        "fid": 255,
        "point_uid": "SB-SLK-008",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Gunung Talang",
        "desa_kel": "Batang Barus",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/20261011_103119AMByGPSMapCamera.jpg",
            "filename": "20261011_103119AMByGPSMapCamera.jpg",
            "original_filename": "20261011_103119AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20261011_103119AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20261011_103119AMByGPSMapCamera.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.612215,
        "lat": -0.949275
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.607658,
          -0.947302
        ]
      },
      "properties": {
        "fid": 256,
        "point_uid": "SB-SLK-009",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Gunung Talang",
        "desa_kel": "Batang Barus",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/20261011_104052AMByGPSMapCamera.jpg",
            "filename": "20261011_104052AMByGPSMapCamera.jpg",
            "original_filename": "20261011_104052AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20261011_104052AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20261011_104052AMByGPSMapCamera.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.607658,
        "lat": -0.947302
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.619391,
          -0.953236
        ]
      },
      "properties": {
        "fid": 257,
        "point_uid": "SB-SLK-010",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Gunung Talang",
        "desa_kel": "Batang Barus",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-09-22",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20260925100431898.jpg",
            "filename": "flood-hwm-survey_20260925100431898.jpg",
            "original_filename": "flood-hwm-survey_20260925100431898.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20260925100431898.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20260925100431898.jpg",
            "is_primary": true
          },
          {
            "id": "Solok/20260924_103211AMByGPSMapCamera.jpg",
            "filename": "20260924_103211AMByGPSMapCamera.jpg",
            "original_filename": "20260924_103211AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260924_103211AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260924_103211AMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260924_114526AMByGPSMapCamera.jpg",
            "filename": "20260924_114526AMByGPSMapCamera.jpg",
            "original_filename": "20260924_114526AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260924_114526AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260924_114526AMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260924_31900PMByGPSMapCamera.jpg",
            "filename": "20260924_31900PMByGPSMapCamera.jpg",
            "original_filename": "20260924_31900PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260924_31900PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260924_31900PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260924_31909PMByGPSMapCamera.jpg",
            "filename": "20260924_31909PMByGPSMapCamera.jpg",
            "original_filename": "20260924_31909PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260924_31909PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260924_31909PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260925_94322AMByGPSMapCamera.jpg",
            "filename": "20260925_94322AMByGPSMapCamera.jpg",
            "original_filename": "20260925_94322AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260925_94322AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260925_94322AMByGPSMapCamera.jpg",
            "is_primary": false
          }
        ],
        "has_photo": true,
        "photo_count": 6,
        "lon": 100.619391,
        "lat": -0.953236
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.655278,
          -0.823853
        ]
      },
      "properties": {
        "fid": 258,
        "point_uid": "SB-SLK-011",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Koto Baru",
        "is_flooded": true,
        "water_depth_cm": 63.0,
        "depth_label": "63 cm (0.63 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20260925110942720.jpg",
            "filename": "flood-hwm-survey_20260925110942720.jpg",
            "original_filename": "flood-hwm-survey_20260925110942720.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20260925110942720.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20260925110942720.jpg",
            "is_primary": true
          },
          {
            "id": "Solok/20260925_110919AMByGPSMapCamera.jpg",
            "filename": "20260925_110919AMByGPSMapCamera.jpg",
            "original_filename": "20260925_110919AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260925_110919AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260925_110919AMByGPSMapCamera.jpg",
            "is_primary": false
          }
        ],
        "has_photo": true,
        "photo_count": 2,
        "lon": 100.655278,
        "lat": -0.823853
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.652542,
          -0.817975
        ]
      },
      "properties": {
        "fid": 259,
        "point_uid": "SB-SLK-012",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Selayo",
        "is_flooded": true,
        "water_depth_cm": 60.0,
        "depth_label": "60 cm (0.60 m)",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Sekretaris Camat",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/flood-hwm-survey_20260925151228302.jpg",
            "filename": "flood-hwm-survey_20260925151228302.jpg",
            "original_filename": "flood-hwm-survey_20260925151228302.jpg",
            "path": "photos/hd/Solok/flood-hwm-survey_20260925151228302.jpg",
            "thumb": "photos/thumbs/Solok/flood-hwm-survey_20260925151228302.jpg",
            "is_primary": true
          },
          {
            "id": "Solok/20260925_31123PMByGPSMapCamera.jpg",
            "filename": "20260925_31123PMByGPSMapCamera.jpg",
            "original_filename": "20260925_31123PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260925_31123PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260925_31123PMByGPSMapCamera.jpg",
            "is_primary": false
          }
        ],
        "has_photo": true,
        "photo_count": 2,
        "lon": 100.652542,
        "lat": -0.817975
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.649002,
          -0.831231
        ]
      },
      "properties": {
        "fid": 260,
        "point_uid": "SB-SLK-013",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Koto Baru",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/WA_20260928_1034_125244.jpg",
            "filename": "WA_20260928_1034_125244.jpg",
            "original_filename": "WA_20260928_1034_125244.jpg",
            "path": "photos/hd/Solok/WA_20260928_1034_125244.jpg",
            "thumb": "photos/thumbs/Solok/WA_20260928_1034_125244.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.649002,
        "lat": -0.831231
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.6535,
          -0.819383
        ]
      },
      "properties": {
        "fid": 261,
        "point_uid": "SB-SLK-019",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Koto Baru",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": 48.0,
        "duration_label": "48 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/20260928_104820AMByGPSMapCamera.jpg",
            "filename": "20260928_104820AMByGPSMapCamera.jpg",
            "original_filename": "20260928_104820AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_104820AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_104820AMByGPSMapCamera.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.6535,
        "lat": -0.819383
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.653468,
          -0.82158
        ]
      },
      "properties": {
        "fid": 262,
        "point_uid": "SB-SLK-020",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Koto Baru",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok/20260928_110723AMByGPSMapCamera.jpg",
            "filename": "20260928_110723AMByGPSMapCamera.jpg",
            "original_filename": "20260928_110723AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_110723AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_110723AMByGPSMapCamera.jpg",
            "is_primary": true
          },
          {
            "id": "Solok/WA_20260928_1059_125243.jpg",
            "filename": "WA_20260928_1059_125243.jpg",
            "original_filename": "WA_20260928_1059_125243.jpg",
            "path": "photos/hd/Solok/WA_20260928_1059_125243.jpg",
            "thumb": "photos/thumbs/Solok/WA_20260928_1059_125243.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/WA_20260928_1059_125243_1.jpg",
            "filename": "WA_20260928_1059_125243_1.jpg",
            "original_filename": "WA_20260928_1059_125243_1.jpg",
            "path": "photos/hd/Solok/WA_20260928_1059_125243_1.jpg",
            "thumb": "photos/thumbs/Solok/WA_20260928_1059_125243_1.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/WA_20260928_1102_125242.jpg",
            "filename": "WA_20260928_1102_125242.jpg",
            "original_filename": "WA_20260928_1102_125242.jpg",
            "path": "photos/hd/Solok/WA_20260928_1102_125242.jpg",
            "thumb": "photos/thumbs/Solok/WA_20260928_1102_125242.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_110753AMByGPSMapCamera.jpg",
            "filename": "20260928_110753AMByGPSMapCamera.jpg",
            "original_filename": "20260928_110753AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_110753AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_110753AMByGPSMapCamera.jpg",
            "is_primary": false
          }
        ],
        "has_photo": true,
        "photo_count": 5,
        "lon": 100.653468,
        "lat": -0.82158
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.651827,
          -0.810255
        ]
      },
      "properties": {
        "fid": 263,
        "point_uid": "SB-SLK-021",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Selayo",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/20260928_111917AMByGPSMapCamera.jpg",
            "filename": "20260928_111917AMByGPSMapCamera.jpg",
            "original_filename": "20260928_111917AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_111917AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_111917AMByGPSMapCamera.jpg",
            "is_primary": true
          },
          {
            "id": "Solok/20260928_111934AMByGPSMapCamera.jpg",
            "filename": "20260928_111934AMByGPSMapCamera.jpg",
            "original_filename": "20260928_111934AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_111934AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_111934AMByGPSMapCamera.jpg",
            "is_primary": false
          }
        ],
        "has_photo": true,
        "photo_count": 2,
        "lon": 100.651827,
        "lat": -0.810255
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.642585,
          -0.806257
        ]
      },
      "properties": {
        "fid": 264,
        "point_uid": "SB-SLK-022",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Selayo",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/WhatsApp Image 2026-11-30 at 16.36.07.jpg",
            "filename": "WhatsApp Image 2026-11-30 at 16.36.07.jpg",
            "original_filename": "WhatsApp Image 2026-11-30 at 16.36.07.jpeg",
            "path": "photos/hd/Solok/WhatsApp Image 2026-11-30 at 16.36.07.jpg",
            "thumb": "photos/thumbs/Solok/WhatsApp Image 2026-11-30 at 16.36.07.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.642585,
        "lat": -0.806257
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.63688,
          -0.818663
        ]
      },
      "properties": {
        "fid": 265,
        "point_uid": "SB-SLK-023",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Selayo",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok/20260928_120325PMByGPSMapCamera.jpg",
            "filename": "20260928_120325PMByGPSMapCamera.jpg",
            "original_filename": "20260928_120325PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_120325PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_120325PMByGPSMapCamera.jpg",
            "is_primary": true
          },
          {
            "id": "Solok/WA_20260928_1205_125236_1.jpg",
            "filename": "WA_20260928_1205_125236_1.jpg",
            "original_filename": "WA_20260928_1205_125236_1.jpg",
            "path": "photos/hd/Solok/WA_20260928_1205_125236_1.jpg",
            "thumb": "photos/thumbs/Solok/WA_20260928_1205_125236_1.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/WA_20260928_1251_125242_1.jpg",
            "filename": "WA_20260928_1251_125242_1.jpg",
            "original_filename": "WA_20260928_1251_125242_1.jpg",
            "path": "photos/hd/Solok/WA_20260928_1251_125242_1.jpg",
            "thumb": "photos/thumbs/Solok/WA_20260928_1251_125242_1.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_120337PMByGPSMapCamera.jpg",
            "filename": "20260928_120337PMByGPSMapCamera.jpg",
            "original_filename": "20260928_120337PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_120337PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_120337PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_120354PMByGPSMapCamera.jpg",
            "filename": "20260928_120354PMByGPSMapCamera.jpg",
            "original_filename": "20260928_120354PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_120354PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_120354PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_120818PMByGPSMapCamera.jpg",
            "filename": "20260928_120818PMByGPSMapCamera.jpg",
            "original_filename": "20260928_120818PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_120818PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_120818PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_124601PMByGPSMapCamera.jpg",
            "filename": "20260928_124601PMByGPSMapCamera.jpg",
            "original_filename": "20260928_124601PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_124601PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_124601PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_124655PMByGPSMapCamera.jpg",
            "filename": "20260928_124655PMByGPSMapCamera.jpg",
            "original_filename": "20260928_124655PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_124655PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_124655PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_125047PMByGPSMapCamera.jpg",
            "filename": "20260928_125047PMByGPSMapCamera.jpg",
            "original_filename": "20260928_125047PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_125047PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_125047PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_125050PMByGPSMapCamera.jpg",
            "filename": "20260928_125050PMByGPSMapCamera.jpg",
            "original_filename": "20260928_125050PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_125050PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_125050PMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260928_125100PMByGPSMapCamera.jpg",
            "filename": "20260928_125100PMByGPSMapCamera.jpg",
            "original_filename": "20260928_125100PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_125100PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_125100PMByGPSMapCamera.jpg",
            "is_primary": false
          }
        ],
        "has_photo": true,
        "photo_count": 11,
        "lon": 100.63688,
        "lat": -0.818663
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.633999,
          -0.81865
        ]
      },
      "properties": {
        "fid": 266,
        "point_uid": "SB-SLK-024",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Selayo",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/20260928_120818PMByGPSMapCamera.jpg",
            "filename": "20260928_120818PMByGPSMapCamera.jpg",
            "original_filename": "20260928_120818PMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260928_120818PMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260928_120818PMByGPSMapCamera.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.633999,
        "lat": -0.81865
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.666524,
          -0.828916
        ]
      },
      "properties": {
        "fid": 267,
        "point_uid": "SB-SLK-026",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Kubung",
        "desa_kel": "Koto Baru",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/WhatsApp Image 2026-11-30 at 16.31.04.jpg",
            "filename": "WhatsApp Image 2026-11-30 at 16.31.04.jpg",
            "original_filename": "WhatsApp Image 2026-11-30 at 16.31.04.jpeg",
            "path": "photos/hd/Solok/WhatsApp Image 2026-11-30 at 16.31.04.jpg",
            "thumb": "photos/thumbs/Solok/WhatsApp Image 2026-11-30 at 16.31.04.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.666524,
        "lat": -0.828916
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.68057,
          -0.845922
        ]
      },
      "properties": {
        "fid": 268,
        "point_uid": "SB-SLK-027",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Bukit Sundi",
        "desa_kel": "Muaro Paneh",
        "is_flooded": true,
        "water_depth_cm": 46.0,
        "depth_label": "46 cm (0.46 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/20260929_92336AMByGPSMapCamera.jpg",
            "filename": "20260929_92336AMByGPSMapCamera.jpg",
            "original_filename": "20260929_92336AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260929_92336AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260929_92336AMByGPSMapCamera.jpg",
            "is_primary": true
          },
          {
            "id": "Solok/WA_20260929_0923_125236.jpg",
            "filename": "WA_20260929_0923_125236.jpg",
            "original_filename": "WA_20260929_0923_125236.jpg",
            "path": "photos/hd/Solok/WA_20260929_0923_125236.jpg",
            "thumb": "photos/thumbs/Solok/WA_20260929_0923_125236.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/WA_20260929_0927_125235.jpg",
            "filename": "WA_20260929_0927_125235.jpg",
            "original_filename": "WA_20260929_0927_125235.jpg",
            "path": "photos/hd/Solok/WA_20260929_0927_125235.jpg",
            "thumb": "photos/thumbs/Solok/WA_20260929_0927_125235.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260929_92340AMByGPSMapCamera.jpg",
            "filename": "20260929_92340AMByGPSMapCamera.jpg",
            "original_filename": "20260929_92340AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260929_92340AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260929_92340AMByGPSMapCamera.jpg",
            "is_primary": false
          },
          {
            "id": "Solok/20260929_92351AMByGPSMapCamera.jpg",
            "filename": "20260929_92351AMByGPSMapCamera.jpg",
            "original_filename": "20260929_92351AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260929_92351AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260929_92351AMByGPSMapCamera.jpg",
            "is_primary": false
          }
        ],
        "has_photo": true,
        "photo_count": 5,
        "lon": 100.68057,
        "lat": -0.845922
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.679752,
          -0.845132
        ]
      },
      "properties": {
        "fid": 269,
        "point_uid": "SB-SLK-028",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Bukit Sundi",
        "desa_kel": "Muaro Paneh",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok/20260929_92340AMByGPSMapCamera.jpg",
            "filename": "20260929_92340AMByGPSMapCamera.jpg",
            "original_filename": "20260929_92340AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260929_92340AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260929_92340AMByGPSMapCamera.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.679752,
        "lat": -0.845132
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.682356,
          -0.85005
        ]
      },
      "properties": {
        "fid": 270,
        "point_uid": "SB-SLK-029",
        "kab_kota": "Solok",
        "kab_slug": "Solok",
        "kecamatan": "Bukit Sundi",
        "desa_kel": "Muaro Paneh",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok/20260929_93820AMByGPSMapCamera.jpg",
            "filename": "20260929_93820AMByGPSMapCamera.jpg",
            "original_filename": "20260929_93820AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260929_93820AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260929_93820AMByGPSMapCamera.jpg",
            "is_primary": true
          },
          {
            "id": "Solok/20260929_93846AMByGPSMapCamera.jpg",
            "filename": "20260929_93846AMByGPSMapCamera.jpg",
            "original_filename": "20260929_93846AMByGPSMapCamera.jpg",
            "path": "photos/hd/Solok/20260929_93846AMByGPSMapCamera.jpg",
            "thumb": "photos/thumbs/Solok/20260929_93846AMByGPSMapCamera.jpg",
            "is_primary": false
          }
        ],
        "has_photo": true,
        "photo_count": 2,
        "lon": 100.682356,
        "lat": -0.85005
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.188782,
          -1.582299
        ]
      },
      "properties": {
        "fid": 271,
        "point_uid": "SB-SLS-001",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir",
        "desa_kel": "Lubuk Gadang Selatan",
        "is_flooded": true,
        "water_depth_cm": 70.0,
        "depth_label": "70 cm (0.70 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-11-14",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261015132420822.jpg",
            "filename": "flood-hwm-survey_20261015132420822.jpg",
            "original_filename": "flood-hwm-survey_20261015132420822.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261015132420822.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261015132420822.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.188782,
        "lat": -1.582299
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.168084,
          -1.591726
        ]
      },
      "properties": {
        "fid": 272,
        "point_uid": "SB-SLS-002",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir",
        "desa_kel": "Lubuk Gadang Selatan",
        "is_flooded": true,
        "water_depth_cm": 300.0,
        "depth_label": "300 cm (3.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2019-10-16",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261015133800799.jpg",
            "filename": "flood-hwm-survey_20261015133800799.jpg",
            "original_filename": "flood-hwm-survey_20261015133800799.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261015133800799.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261015133800799.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.168084,
        "lat": -1.591726
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.289474,
          -1.505707
        ]
      },
      "properties": {
        "fid": 273,
        "point_uid": "SB-SLS-003",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir",
        "desa_kel": "Lubuk Gadang Utara",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "1988-10-20",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261015141404688.jpg",
            "filename": "flood-hwm-survey_20261015141404688.jpg",
            "original_filename": "flood-hwm-survey_20261015141404688.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261015141404688.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261015141404688.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.289474,
        "lat": -1.505707
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.361043,
          -1.392772
        ]
      },
      "properties": {
        "fid": 274,
        "point_uid": "SB-SLS-004",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir Jujuan",
        "desa_kel": "Padang Limau Sundai",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2024-01-24",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261016090836015.jpg",
            "filename": "flood-hwm-survey_20261016090836015.jpg",
            "original_filename": "flood-hwm-survey_20261016090836015.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261016090836015.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261016090836015.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.361043,
        "lat": -1.392772
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.38669,
          -1.374463
        ]
      },
      "properties": {
        "fid": 275,
        "point_uid": "SB-SLS-005",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir Batang Hari",
        "desa_kel": "Ranah Pantai Cermin",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2024-02-06",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261016092857026.jpg",
            "filename": "flood-hwm-survey_20261016092857026.jpg",
            "original_filename": "flood-hwm-survey_20261016092857026.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261016092857026.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261016092857026.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.38669,
        "lat": -1.374463
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.380816,
          -1.333905
        ]
      },
      "properties": {
        "fid": 276,
        "point_uid": "SB-SLS-006",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir Batang Hari",
        "desa_kel": "Abai",
        "is_flooded": true,
        "water_depth_cm": 70.0,
        "depth_label": "70 cm (0.70 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-10-15",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261016101839609.jpg",
            "filename": "flood-hwm-survey_20261016101839609.jpg",
            "original_filename": "flood-hwm-survey_20261016101839609.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261016101839609.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261016101839609.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.380816,
        "lat": -1.333905
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.387138,
          -1.32595
        ]
      },
      "properties": {
        "fid": 277,
        "point_uid": "SB-SLS-007",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir Batang Hari",
        "desa_kel": "Abai",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 24.0,
        "duration_label": "24 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-10-15",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261016103838863.jpg",
            "filename": "flood-hwm-survey_20261016103838863.jpg",
            "original_filename": "flood-hwm-survey_20261016103838863.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261016103838863.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261016103838863.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.387138,
        "lat": -1.32595
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.465126,
          -1.415916
        ]
      },
      "properties": {
        "fid": 278,
        "point_uid": "SB-SLS-008",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir Balai Janggo",
        "desa_kel": "Sungai Kunyit",
        "is_flooded": true,
        "water_depth_cm": 70.0,
        "depth_label": "70 cm (0.70 m)",
        "flood_duration_hrs": 36.0,
        "duration_label": "36 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2019-10-24",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261016114232549.jpg",
            "filename": "flood-hwm-survey_20261016114232549.jpg",
            "original_filename": "flood-hwm-survey_20261016114232549.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261016114232549.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261016114232549.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.465126,
        "lat": -1.415916
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.467034,
          -1.412798
        ]
      },
      "properties": {
        "fid": 279,
        "point_uid": "SB-SLS-009",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sangir Balai Janggo",
        "desa_kel": "Sungai Kunyit",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2019-10-24",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261016115703345.jpg",
            "filename": "flood-hwm-survey_20261016115703345.jpg",
            "original_filename": "flood-hwm-survey_20261016115703345.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261016115703345.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261016115703345.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.467034,
        "lat": -1.412798
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.086462,
          -1.518418
        ]
      },
      "properties": {
        "fid": 280,
        "point_uid": "SB-SLS-010",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Pauh Duo",
        "desa_kel": "Alam Pauh Duo",
        "is_flooded": true,
        "water_depth_cm": 120.0,
        "depth_label": "120 cm (1.20 m)",
        "flood_duration_hrs": 9.0,
        "duration_label": "9 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-11-20",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017084509790.jpg",
            "filename": "flood-hwm-survey_20261017084509790.jpg",
            "original_filename": "flood-hwm-survey_20261017084509790.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017084509790.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017084509790.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.086462,
        "lat": -1.518418
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.08006,
          -1.531399
        ]
      },
      "properties": {
        "fid": 281,
        "point_uid": "SB-SLS-011",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Pauh Duo",
        "desa_kel": "Luak Kapau Alam Pauh Duo",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2024-11-14",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017091439802.jpg",
            "filename": "flood-hwm-survey_20261017091439802.jpg",
            "original_filename": "flood-hwm-survey_20261017091439802.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017091439802.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017091439802.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.08006,
        "lat": -1.531399
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.086391,
          -1.541802
        ]
      },
      "properties": {
        "fid": 282,
        "point_uid": "SB-SLS-012",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Pauh Duo",
        "desa_kel": "Luak Kapau Alam Pauh Duo",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 8.0,
        "duration_label": "8 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2024-11-14",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017092454346.jpg",
            "filename": "flood-hwm-survey_20261017092454346.jpg",
            "original_filename": "flood-hwm-survey_20261017092454346.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017092454346.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017092454346.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.086391,
        "lat": -1.541802
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.071917,
          -1.519344
        ]
      },
      "properties": {
        "fid": 283,
        "point_uid": "SB-SLS-013",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Pauh Duo",
        "desa_kel": "Luak Kapau Alam Pauh Duo",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2016-10-20",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017094858644.jpg",
            "filename": "flood-hwm-survey_20261017094858644.jpg",
            "original_filename": "flood-hwm-survey_20261017094858644.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017094858644.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017094858644.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.071917,
        "lat": -1.519344
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.057614,
          -1.487272
        ]
      },
      "properties": {
        "fid": 284,
        "point_uid": "SB-SLS-014",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sungai Pagu",
        "desa_kel": "Koto Baru",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2016-11-17",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017101451228.jpg",
            "filename": "flood-hwm-survey_20261017101451228.jpg",
            "original_filename": "flood-hwm-survey_20261017101451228.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017101451228.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017101451228.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.057614,
        "lat": -1.487272
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.055831,
          -1.509678
        ]
      },
      "properties": {
        "fid": 285,
        "point_uid": "SB-SLS-015",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sungai Pagu",
        "desa_kel": "Bomas",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-11-13",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017104335504.jpg",
            "filename": "flood-hwm-survey_20261017104335504.jpg",
            "original_filename": "flood-hwm-survey_20261017104335504.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017104335504.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017104335504.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.055831,
        "lat": -1.509678
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.044531,
          -1.495038
        ]
      },
      "properties": {
        "fid": 286,
        "point_uid": "SB-SLS-016",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sungai Pagu",
        "desa_kel": "Sako Pasia Talang",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "1995-02-15",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017110418936.jpg",
            "filename": "flood-hwm-survey_20261017110418936.jpg",
            "original_filename": "flood-hwm-survey_20261017110418936.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017110418936.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017110418936.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.044531,
        "lat": -1.495038
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.037904,
          -1.473638
        ]
      },
      "properties": {
        "fid": 287,
        "point_uid": "SB-SLS-017",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sungai Pagu",
        "desa_kel": "Pasir Talang Barat",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 5.0,
        "duration_label": "5 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2020-11-12",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017113910094.jpg",
            "filename": "flood-hwm-survey_20261017113910094.jpg",
            "original_filename": "flood-hwm-survey_20261017113910094.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017113910094.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017113910094.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.037904,
        "lat": -1.473638
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.051244,
          -1.476382
        ]
      },
      "properties": {
        "fid": 288,
        "point_uid": "SB-SLS-018",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sungai Pagu",
        "desa_kel": "Pasir Talang Selatan",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2019-12-11",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017114942604.jpg",
            "filename": "flood-hwm-survey_20261017114942604.jpg",
            "original_filename": "flood-hwm-survey_20261017114942604.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017114942604.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017114942604.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.051244,
        "lat": -1.476382
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.058056,
          -1.477365
        ]
      },
      "properties": {
        "fid": 289,
        "point_uid": "SB-SLS-019",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sungai Pagu",
        "desa_kel": "Pasar Muara Labuh",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2015-12-17",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017120028225.jpg",
            "filename": "flood-hwm-survey_20261017120028225.jpg",
            "original_filename": "flood-hwm-survey_20261017120028225.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017120028225.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017120028225.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.058056,
        "lat": -1.477365
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.03556,
          -1.37379
        ]
      },
      "properties": {
        "fid": 290,
        "point_uid": "SB-SLS-020",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Koto Parik Gadang Diateh",
        "desa_kel": "Pakan Rabaa Timur",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2019-11-14",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017144646257.jpg",
            "filename": "flood-hwm-survey_20261017144646257.jpg",
            "original_filename": "flood-hwm-survey_20261017144646257.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017144646257.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017144646257.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.03556,
        "lat": -1.37379
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.977642,
          -1.375113
        ]
      },
      "properties": {
        "fid": 291,
        "point_uid": "SB-SLS-021",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Koto Parik Gadang Diateh",
        "desa_kel": "Pakan Rabaa Utara",
        "is_flooded": true,
        "water_depth_cm": 100.0,
        "depth_label": "100 cm (1.00 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2023-11-16",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017154649091.jpg",
            "filename": "flood-hwm-survey_20261017154649091.jpg",
            "original_filename": "flood-hwm-survey_20261017154649091.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017154649091.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017154649091.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.977642,
        "lat": -1.375113
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.004702,
          -1.424607
        ]
      },
      "properties": {
        "fid": 292,
        "point_uid": "SB-SLS-022",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Koto Parik Gadang Diateh",
        "desa_kel": "Pakan Rabaa Tengah",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-11-14",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017160442625.jpg",
            "filename": "flood-hwm-survey_20261017160442625.jpg",
            "original_filename": "flood-hwm-survey_20261017160442625.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017160442625.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017160442625.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.004702,
        "lat": -1.424607
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.018065,
          -1.431585
        ]
      },
      "properties": {
        "fid": 293,
        "point_uid": "SB-SLS-023",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Koto Parik Gadang Diateh",
        "desa_kel": "Pakan Rabaa",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2012-11-23",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017162145866.jpg",
            "filename": "flood-hwm-survey_20261017162145866.jpg",
            "original_filename": "flood-hwm-survey_20261017162145866.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017162145866.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017162145866.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.018065,
        "lat": -1.431585
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.013323,
          -1.43124
        ]
      },
      "properties": {
        "fid": 294,
        "point_uid": "SB-SLS-024",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Koto Parik Gadang Diateh",
        "desa_kel": "Pakan Rabaa",
        "is_flooded": true,
        "water_depth_cm": 150.0,
        "depth_label": "150 cm (1.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2019-11-14",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261017163800153.jpg",
            "filename": "flood-hwm-survey_20261017163800153.jpg",
            "original_filename": "flood-hwm-survey_20261017163800153.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261017163800153.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261017163800153.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.013323,
        "lat": -1.43124
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          101.081139,
          -1.509882
        ]
      },
      "properties": {
        "fid": 295,
        "point_uid": "SB-SLS-025",
        "kab_kota": "Solok Selatan",
        "kab_slug": "Solok_Selatan",
        "kecamatan": "Sungai Pagu",
        "desa_kel": "Pulakek Koto Baru",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Tidak Tercatat",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "1991-10-24",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Solok_Selatan/flood-hwm-survey_20261018101904237.jpg",
            "filename": "flood-hwm-survey_20261018101904237.jpg",
            "original_filename": "flood-hwm-survey_20261018101904237.jpg",
            "path": "photos/hd/Solok_Selatan/flood-hwm-survey_20261018101904237.jpg",
            "thumb": "photos/thumbs/Solok_Selatan/flood-hwm-survey_20261018101904237.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 101.081139,
        "lat": -1.509882
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.403117,
          -0.393277
        ]
      },
      "properties": {
        "fid": 296,
        "point_uid": "SB-TDR-001",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "X Koto",
        "desa_kel": "Koto Baru",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 0.5,
        "duration_label": "0.5 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-12-01",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "not_recorded",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.403117,
        "lat": -0.393277
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.393214,
          -0.405639
        ]
      },
      "properties": {
        "fid": 297,
        "point_uid": "SB-TDR-002",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "X Koto",
        "desa_kel": "Pandai Sikek",
        "is_flooded": true,
        "water_depth_cm": 15.0,
        "depth_label": "15 cm (0.15 m)",
        "flood_duration_hrs": 2.0,
        "duration_label": "2 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2024-05-12",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20260912114141566.jpg",
            "filename": "flood-hwm-survey_20260912114141566.jpg",
            "original_filename": "flood-hwm-survey_20260912114141566.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20260912114141566.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20260912114141566.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.393214,
        "lat": -0.405639
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.385393,
          -0.421506
        ]
      },
      "properties": {
        "fid": 298,
        "point_uid": "SB-TDR-003",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "X Koto",
        "desa_kel": "Koto Laweh",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2024-05-12",
        "interviewee_role": "Kepala Dusun atau sejenisnya",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20260912122009083.jpg",
            "filename": "flood-hwm-survey_20260912122009083.jpg",
            "original_filename": "flood-hwm-survey_20260912122009083.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20260912122009083.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20260912122009083.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.385393,
        "lat": -0.421506
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.390162,
          -0.422739
        ]
      },
      "properties": {
        "fid": 299,
        "point_uid": "SB-TDR-004",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "X Koto",
        "desa_kel": "Koto Laweh",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2024-05-12",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20260912122923396.jpg",
            "filename": "flood-hwm-survey_20260912122923396.jpg",
            "original_filename": "flood-hwm-survey_20260912122923396.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20260912122923396.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20260912122923396.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.390162,
        "lat": -0.422739
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.519538,
          -0.445234
        ]
      },
      "properties": {
        "fid": 300,
        "point_uid": "SB-TDR-005",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Pariangan",
        "desa_kel": "Sungai Jambu",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Semak / Tanah Kosong",
        "event_date": "2024-05-11",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261022114440278.jpg",
            "filename": "flood-hwm-survey_20261022114440278.jpg",
            "original_filename": "flood-hwm-survey_20261022114440278.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261022114440278.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261022114440278.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.519538,
        "lat": -0.445234
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.513241,
          -0.432891
        ]
      },
      "properties": {
        "fid": 301,
        "point_uid": "SB-TDR-006",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Pariangan",
        "desa_kel": "Sungai Jambu",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2024-05-11",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261022115348570.jpg",
            "filename": "flood-hwm-survey_20261022115348570.jpg",
            "original_filename": "flood-hwm-survey_20261022115348570.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261022115348570.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261022115348570.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.513241,
        "lat": -0.432891
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.534021,
          -0.455663
        ]
      },
      "properties": {
        "fid": 302,
        "point_uid": "SB-TDR-007",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Lima Kaum",
        "desa_kel": "Parambahan",
        "is_flooded": true,
        "water_depth_cm": 500.0,
        "depth_label": "500 cm (5.00 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-05-11",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "extent_only_galodo_extreme",
        "photo_status": "linked",
        "category": "Galodo / Ekstrem",
        "category_label": "Galodo / Bandang Ekstrem",
        "category_short": "Galodo / Ekstrem",
        "color": "#a855f7",
        "fa_icon": "fa-burst",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261022122727809.jpg",
            "filename": "flood-hwm-survey_20261022122727809.jpg",
            "original_filename": "flood-hwm-survey_20261022122727809.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261022122727809.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261022122727809.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.534021,
        "lat": -0.455663
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.609633,
          -0.449793
        ]
      },
      "properties": {
        "fid": 303,
        "point_uid": "SB-TDR-008",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Pagaruyung",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2024-05-11",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261022134104312.jpg",
            "filename": "flood-hwm-survey_20261022134104312.jpg",
            "original_filename": "flood-hwm-survey_20261022134104312.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261022134104312.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261022134104312.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.609633,
        "lat": -0.449793
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.567172,
          -0.482417
        ]
      },
      "properties": {
        "fid": 304,
        "point_uid": "SB-TDR-012",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Rambatan",
        "desa_kel": "Rambatan",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-10-13",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261023094315691.jpg",
            "filename": "flood-hwm-survey_20261023094315691.jpg",
            "original_filename": "flood-hwm-survey_20261023094315691.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261023094315691.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261023094315691.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.567172,
        "lat": -0.482417
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.54814,
          -0.51167
        ]
      },
      "properties": {
        "fid": 305,
        "point_uid": "SB-TDR-014",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Rambatan",
        "desa_kel": "Iii Koto",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2025-11-03",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261023101010092.jpg",
            "filename": "flood-hwm-survey_20261023101010092.jpg",
            "original_filename": "flood-hwm-survey_20261023101010092.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261023101010092.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261023101010092.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.54814,
        "lat": -0.51167
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.523334,
          -0.489137
        ]
      },
      "properties": {
        "fid": 306,
        "point_uid": "SB-TDR-015",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Pariangan",
        "desa_kel": "Batu Basa",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2023-05-11",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261023105718812.jpg",
            "filename": "flood-hwm-survey_20261023105718812.jpg",
            "original_filename": "flood-hwm-survey_20261023105718812.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261023105718812.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261023105718812.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.523334,
        "lat": -0.489137
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.546172,
          -0.514988
        ]
      },
      "properties": {
        "fid": 307,
        "point_uid": "SB-TDR-017",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Rambatan",
        "desa_kel": "Iii Koto",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Bekas sedimen/lumpur pada dinding",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261023111838783.jpg",
            "filename": "flood-hwm-survey_20261023111838783.jpg",
            "original_filename": "flood-hwm-survey_20261023111838783.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261023111838783.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261023111838783.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.546172,
        "lat": -0.514988
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.48789,
          -0.527029
        ]
      },
      "properties": {
        "fid": 308,
        "point_uid": "SB-TDR-019",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Batipuah Selatan",
        "desa_kel": "Sumpur",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2025-05-11",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261023115326672.jpg",
            "filename": "flood-hwm-survey_20261023115326672.jpg",
            "original_filename": "flood-hwm-survey_20261023115326672.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261023115326672.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261023115326672.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.48789,
        "lat": -0.527029
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.497492,
          -0.518354
        ]
      },
      "properties": {
        "fid": 309,
        "point_uid": "SB-TDR-020",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Batipuh",
        "desa_kel": "Tanjuang Barulak",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261023120553202.jpg",
            "filename": "flood-hwm-survey_20261023120553202.jpg",
            "original_filename": "flood-hwm-survey_20261023120553202.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261023120553202.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261023120553202.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.497492,
        "lat": -0.518354
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.763448,
          -0.439495
        ]
      },
      "properties": {
        "fid": 310,
        "point_uid": "SB-TDR-021",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Lintau Buo Utara",
        "desa_kel": "Lubuak Jantan",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Sebagian besar bangunan hancur",
        "land_cover": "Hutan",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261024103016333.jpg",
            "filename": "flood-hwm-survey_20261024103016333.jpg",
            "original_filename": "flood-hwm-survey_20261024103016333.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261024103016333.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261024103016333.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.763448,
        "lat": -0.439495
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.792842,
          -0.537217
        ]
      },
      "properties": {
        "fid": 311,
        "point_uid": "SB-TDR-023",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Lintau Buo",
        "desa_kel": "Taluk",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261024112710474.jpg",
            "filename": "flood-hwm-survey_20261024112710474.jpg",
            "original_filename": "flood-hwm-survey_20261024112710474.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261024112710474.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261024112710474.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.792842,
        "lat": -0.537217
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.709402,
          -0.522977
        ]
      },
      "properties": {
        "fid": 312,
        "point_uid": "SB-TDR-026",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Padang Ganting",
        "desa_kel": "Padang Ganting",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-08-15",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261024122342811.jpg",
            "filename": "flood-hwm-survey_20261024122342811.jpg",
            "original_filename": "flood-hwm-survey_20261024122342811.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261024122342811.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261024122342811.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.709402,
        "lat": -0.522977
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.71005,
          -0.534
        ]
      },
      "properties": {
        "fid": 313,
        "point_uid": "SB-TDR-027",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Padang Ganting",
        "desa_kel": "Padang Ganting",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261024123626829.jpg",
            "filename": "flood-hwm-survey_20261024123626829.jpg",
            "original_filename": "flood-hwm-survey_20261024123626829.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261024123626829.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261024123626829.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.71005,
        "lat": -0.534
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.706118,
          -0.546913
        ]
      },
      "properties": {
        "fid": 314,
        "point_uid": "SB-TDR-028",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Padang Ganting",
        "desa_kel": "Padang Ganting",
        "is_flooded": true,
        "water_depth_cm": null,
        "depth_label": "Tidak Tercatat",
        "flood_duration_hrs": null,
        "duration_label": "Tidak Tercatat",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Noda bekas banjir pada interior bangunan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "extent_only_no_depth",
        "photo_status": "linked",
        "category": "Banjir (Kedalaman N/A)",
        "category_label": "Banjir (Kedalaman N/A)",
        "category_short": "Banjir (N/A)",
        "color": "#06b6d4",
        "fa_icon": "fa-circle-question",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261024124408769.jpg",
            "filename": "flood-hwm-survey_20261024124408769.jpg",
            "original_filename": "flood-hwm-survey_20261024124408769.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261024124408769.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261024124408769.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.706118,
        "lat": -0.546913
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.701151,
          -0.524432
        ]
      },
      "properties": {
        "fid": 315,
        "point_uid": "SB-TDR-031",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Tanjung Barulak",
        "is_flooded": true,
        "water_depth_cm": 30.0,
        "depth_label": "30 cm (0.30 m)",
        "flood_duration_hrs": 4.0,
        "duration_label": "4 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261024133254329.jpg",
            "filename": "flood-hwm-survey_20261024133254329.jpg",
            "original_filename": "flood-hwm-survey_20261024133254329.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261024133254329.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261024133254329.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.701151,
        "lat": -0.524432
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.674113,
          -0.491343
        ]
      },
      "properties": {
        "fid": 316,
        "point_uid": "SB-TDR-032",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Tanjung Barulak",
        "is_flooded": true,
        "water_depth_cm": 60.0,
        "depth_label": "60 cm (0.60 m)",
        "flood_duration_hrs": 9.0,
        "duration_label": "9 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-08-28",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "cleared_duplicate_ref",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [],
        "has_photo": false,
        "photo_count": 0,
        "lon": 100.674113,
        "lat": -0.491343
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.641258,
          -0.448563
        ]
      },
      "properties": {
        "fid": 317,
        "point_uid": "SB-TDR-033",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Saruaso",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 6.0,
        "duration_label": "6 jam",
        "flow_source": "Bandang (Flash)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Perkebunan / Kebun Campuran",
        "event_date": "2025-12-14",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261025102140413.jpg",
            "filename": "flood-hwm-survey_20261025102140413.jpg",
            "original_filename": "flood-hwm-survey_20261025102140413.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261025102140413.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261025102140413.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.641258,
        "lat": -0.448563
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.645364,
          -0.456928
        ]
      },
      "properties": {
        "fid": 318,
        "point_uid": "SB-TDR-034",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Saruaso",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Genangan Lokal Hujan Intensitas Tinggi (Pluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-10-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261025103451424.jpg",
            "filename": "flood-hwm-survey_20261025103451424.jpg",
            "original_filename": "flood-hwm-survey_20261025103451424.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261025103451424.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261025103451424.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.645364,
        "lat": -0.456928
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.637495,
          -0.482648
        ]
      },
      "properties": {
        "fid": 319,
        "point_uid": "SB-TDR-035",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Saruaso",
        "is_flooded": true,
        "water_depth_cm": 50.0,
        "depth_label": "50 cm (0.50 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-08-23",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261025104859727.jpg",
            "filename": "flood-hwm-survey_20261025104859727.jpg",
            "original_filename": "flood-hwm-survey_20261025104859727.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261025104859727.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261025104859727.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.637495,
        "lat": -0.482648
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.642217,
          -0.482617
        ]
      },
      "properties": {
        "fid": 320,
        "point_uid": "SB-TDR-036",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Saruaso",
        "is_flooded": true,
        "water_depth_cm": 20.0,
        "depth_label": "20 cm (0.20 m)",
        "flood_duration_hrs": 1.0,
        "duration_label": "1 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "2026-07-21",
        "interviewee_role": "Petugas Lapangan dari Instansi terkait",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261025105941357.jpg",
            "filename": "flood-hwm-survey_20261025105941357.jpg",
            "original_filename": "flood-hwm-survey_20261025105941357.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261025105941357.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261025105941357.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.642217,
        "lat": -0.482617
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.643824,
          -0.483005
        ]
      },
      "properties": {
        "fid": 321,
        "point_uid": "SB-TDR-037",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Saruaso",
        "is_flooded": true,
        "water_depth_cm": 200.0,
        "depth_label": "200 cm (2.00 m)",
        "flood_duration_hrs": 3.0,
        "duration_label": "3 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "-",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Tinggi (> 150 cm)",
        "category_label": "Tinggi (> 150 cm)",
        "category_short": "Tinggi (>150 cm)",
        "color": "#ea4335",
        "fa_icon": "fa-house-flood-water",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261025110451227.jpg",
            "filename": "flood-hwm-survey_20261025110451227.jpg",
            "original_filename": "flood-hwm-survey_20261025110451227.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261025110451227.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261025110451227.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.643824,
        "lat": -0.483005
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.647319,
          -0.483296
        ]
      },
      "properties": {
        "fid": 322,
        "point_uid": "SB-TDR-039",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Koto Tangah",
        "is_flooded": true,
        "water_depth_cm": 10.0,
        "depth_label": "10 cm (0.10 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-08-18",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261025112736179.jpg",
            "filename": "flood-hwm-survey_20261025112736179.jpg",
            "original_filename": "flood-hwm-survey_20261025112736179.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261025112736179.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261025112736179.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.647319,
        "lat": -0.483296
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.644551,
          -0.482406
        ]
      },
      "properties": {
        "fid": 323,
        "point_uid": "SB-TDR-040",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Saruaso",
        "is_flooded": true,
        "water_depth_cm": 80.0,
        "depth_label": "80 cm (0.80 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Lahan Sawah / Pertanian",
        "event_date": "2026-08-25",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Sedang (76-150 cm)",
        "category_label": "Sedang (76 - 150 cm)",
        "category_short": "Sedang (76-150 cm)",
        "color": "#fbbc05",
        "fa_icon": "fa-water",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261025113322216.jpg",
            "filename": "flood-hwm-survey_20261025113322216.jpg",
            "original_filename": "flood-hwm-survey_20261025113322216.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261025113322216.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261025113322216.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.644551,
        "lat": -0.482406
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          100.65513,
          -0.487542
        ]
      },
      "properties": {
        "fid": 324,
        "point_uid": "SB-TDR-041",
        "kab_kota": "Tanah Datar",
        "kab_slug": "Tanah_Datar",
        "kecamatan": "Tanjung Emas",
        "desa_kel": "Saruaso",
        "is_flooded": true,
        "water_depth_cm": 40.0,
        "depth_label": "40 cm (0.40 m)",
        "flood_duration_hrs": 12.0,
        "duration_label": "12 jam",
        "flow_source": "Luapan Air Sungai (Fluvial)",
        "hwm_type": "Hanya sebatas ingatan Informan",
        "land_cover": "Permukiman / Lahan Terbangun",
        "event_date": "Tidak Tercatat",
        "interviewee_role": "Penghuni atau Pemilik Bangunan",
        "validation_use": "depth_and_extent",
        "photo_status": "linked",
        "category": "Rendah (< 76 cm)",
        "category_label": "Rendah (< 76 cm)",
        "category_short": "Rendah (<76 cm)",
        "color": "#34a853",
        "fa_icon": "fa-droplet",
        "photos": [
          {
            "id": "Tanah_Datar/flood-hwm-survey_20261025114713003.jpg",
            "filename": "flood-hwm-survey_20261025114713003.jpg",
            "original_filename": "flood-hwm-survey_20261025114713003.jpg",
            "path": "photos/hd/Tanah_Datar/flood-hwm-survey_20261025114713003.jpg",
            "thumb": "photos/thumbs/Tanah_Datar/flood-hwm-survey_20261025114713003.jpg",
            "is_primary": true
          }
        ],
        "has_photo": true,
        "photo_count": 1,
        "lon": 100.65513,
        "lat": -0.487542
      }
    }
  ]
};
