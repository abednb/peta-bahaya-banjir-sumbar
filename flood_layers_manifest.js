const FLOOD_LAYERS_MANIFEST = {
  "generated_utc": "2026-12-08T10:27:57Z",
  "source_dir": "outputs/Kabupaten_Kota",
  "crs": "EPSG:3857 -> EPSG:4326 bounds",
  "all_bounds": [
    [
      -3.575282,
      98.595357
    ],
    [
      0.907278,
      101.673248
    ]
  ],
  "return_periods": [
    {
      "key": "rp2",
      "label": "2 Years Return Period",
      "short": "RP 2 Tahun",
      "available": false,
      "coming_soon": true,
      "kab_count": 0
    },
    {
      "key": "rp5",
      "label": "5 Years Return Period",
      "short": "RP 5 Tahun",
      "available": false,
      "coming_soon": true,
      "kab_count": 0
    },
    {
      "key": "rp10",
      "label": "10 Years Return Period",
      "short": "RP 10 Tahun",
      "available": false,
      "coming_soon": true,
      "kab_count": 0
    },
    {
      "key": "rp25",
      "label": "25 Years Return Period",
      "short": "RP 25 Tahun",
      "available": false,
      "coming_soon": true,
      "kab_count": 0
    },
    {
      "key": "rp50",
      "label": "50 Years Return Period",
      "short": "RP 50 Tahun",
      "available": false,
      "coming_soon": true,
      "kab_count": 0
    },
    {
      "key": "rp100",
      "label": "100 Years Return Period",
      "short": "RP 100 Tahun",
      "available": true,
      "coming_soon": false,
      "kab_count": 16
    }
  ],
  "layer_types": [
    {
      "key": "depth",
      "label": "Flood Depth Potential",
      "suffix": "_Flood_Depth.tif",
      "description": "Potensi kedalaman genangan hasil pemodelan SFINCS 2D (meter, >= 0.15 m)"
    },
    {
      "key": "index",
      "label": "Flood Hazard Index",
      "suffix": "_FloodHazard_Index.tif",
      "description": "Indeks Bahaya Banjir kontinu Fuzzy Large (0.0 - 1.0)"
    },
    {
      "key": "classes",
      "label": "Flood Hazard Classification",
      "suffix": "_FloodHazard_Classes.tif",
      "description": "Klasifikasi Bahaya Banjir Perka BNPB No. 02/2012 (Rendah, Sedang, Tinggi)"
    }
  ],
  "kab_kota_list": [
    {
      "slug": "Agam",
      "name": "Agam",
      "bounds": [
        [
          -0.479575,
          99.770141
        ],
        [
          -0.029845,
          100.54433
        ]
      ]
    },
    {
      "slug": "Kepulauan_Mentawai",
      "name": "Kepulauan Mentawai",
      "bounds": [
        [
          -3.575282,
          98.595357
        ],
        [
          -0.905104,
          100.786112
        ]
      ]
    },
    {
      "slug": "Kota_Bukittinggi",
      "name": "Kota Bukittinggi",
      "bounds": [
        [
          -0.326084,
          100.332179
        ],
        [
          -0.270523,
          100.408363
        ]
      ]
    },
    {
      "slug": "Kota_Padang",
      "name": "Kota Padang",
      "bounds": [
        [
          -1.13758,
          100.137288
        ],
        [
          -0.725502,
          100.566188
        ]
      ]
    },
    {
      "slug": "Kota_Padang_Panjang",
      "name": "Kota Padang Panjang",
      "bounds": [
        [
          -0.491983,
          100.364819
        ],
        [
          -0.448695,
          100.437988
        ]
      ]
    },
    {
      "slug": "Kota_Pariaman",
      "name": "Kota Pariaman",
      "bounds": [
        [
          -0.676671,
          100.074082
        ],
        [
          -0.548601,
          100.186645
        ]
      ]
    },
    {
      "slug": "Kota_Payakumbuh",
      "name": "Kota Payakumbuh",
      "bounds": [
        [
          -0.277465,
          100.581923
        ],
        [
          -0.18358,
          100.68617
        ]
      ]
    },
    {
      "slug": "Kota_Solok",
      "name": "Kota Solok",
      "bounds": [
        [
          -0.819555,
          100.540988
        ],
        [
          -0.740923,
          100.68585
        ]
      ]
    },
    {
      "slug": "Lima_Puluh_Kota",
      "name": "Lima Puluh Kota",
      "bounds": [
        [
          -0.371414,
          100.264422
        ],
        [
          0.424939,
          100.865097
        ]
      ]
    },
    {
      "slug": "Padang_Pariaman",
      "name": "Padang Pariaman",
      "bounds": [
        [
          -0.876142,
          99.961641
        ],
        [
          -0.320442,
          100.458572
        ]
      ]
    },
    {
      "slug": "Pasaman",
      "name": "Pasaman",
      "bounds": [
        [
          -0.112348,
          99.742913
        ],
        [
          0.907278,
          100.354061
        ]
      ]
    },
    {
      "slug": "Pasaman_Barat",
      "name": "Pasaman Barat",
      "bounds": [
        [
          -0.182629,
          99.166614
        ],
        [
          0.552607,
          100.065758
        ]
      ]
    },
    {
      "slug": "Pesisir_Selatan",
      "name": "Pesisir Selatan",
      "bounds": [
        [
          -2.479828,
          100.29488
        ],
        [
          -0.95779,
          101.293716
        ]
      ]
    },
    {
      "slug": "Solok",
      "name": "Solok",
      "bounds": [
        [
          -1.330084,
          100.425481
        ],
        [
          -0.531293,
          101.263134
        ]
      ]
    },
    {
      "slug": "Solok_Selatan",
      "name": "Solok Selatan",
      "bounds": [
        [
          -1.725874,
          100.887431
        ],
        [
          -1.003965,
          101.673248
        ]
      ]
    },
    {
      "slug": "Tanah_Datar",
      "name": "Tanah Datar",
      "bounds": [
        [
          -0.660165,
          100.312594
        ],
        [
          -0.277878,
          100.84994
        ]
      ]
    }
  ],
  "layers": {
    "rp100": {
      "classes": {
        "Agam": {
          "slug": "Agam",
          "name": "Agam",
          "path": "flood_layers/rp100/classes/Agam.png",
          "bounds": [
            [
              -0.479575,
              99.770141
            ],
            [
              -0.029845,
              100.54433
            ]
          ],
          "width": 3072,
          "height": 1785
        },
        "Kota_Bukittinggi": {
          "slug": "Kota_Bukittinggi",
          "name": "Kota Bukittinggi",
          "path": "flood_layers/rp100/classes/Kota_Bukittinggi.png",
          "bounds": [
            [
              -0.326084,
              100.332179
            ],
            [
              -0.270523,
              100.408363
            ]
          ],
          "width": 846,
          "height": 617
        },
        "Kepulauan_Mentawai": {
          "slug": "Kepulauan_Mentawai",
          "name": "Kepulauan Mentawai",
          "path": "flood_layers/rp100/classes/Kepulauan_Mentawai.png",
          "bounds": [
            [
              -3.575282,
              98.595357
            ],
            [
              -0.905104,
              100.786112
            ]
          ],
          "width": 2518,
          "height": 3072
        },
        "Kota_Padang_Panjang": {
          "slug": "Kota_Padang_Panjang",
          "name": "Kota Padang Panjang",
          "path": "flood_layers/rp100/classes/Kota_Padang_Panjang.png",
          "bounds": [
            [
              -0.491983,
              100.364819
            ],
            [
              -0.448695,
              100.437988
            ]
          ],
          "width": 813,
          "height": 481
        },
        "Kota_Padang": {
          "slug": "Kota_Padang",
          "name": "Kota Padang",
          "path": "flood_layers/rp100/classes/Kota_Padang.png",
          "bounds": [
            [
              -1.13758,
              100.137288
            ],
            [
              -0.725502,
              100.566188
            ]
          ],
          "width": 3072,
          "height": 2952
        },
        "Kota_Pariaman": {
          "slug": "Kota_Pariaman",
          "name": "Kota Pariaman",
          "path": "flood_layers/rp100/classes/Kota_Pariaman.png",
          "bounds": [
            [
              -0.676671,
              100.074082
            ],
            [
              -0.548601,
              100.186645
            ]
          ],
          "width": 1248,
          "height": 1420
        },
        "Kota_Payakumbuh": {
          "slug": "Kota_Payakumbuh",
          "name": "Kota Payakumbuh",
          "path": "flood_layers/rp100/classes/Kota_Payakumbuh.png",
          "bounds": [
            [
              -0.277465,
              100.581923
            ],
            [
              -0.18358,
              100.68617
            ]
          ],
          "width": 1157,
          "height": 1042
        },
        "Kota_Solok": {
          "slug": "Kota_Solok",
          "name": "Kota Solok",
          "path": "flood_layers/rp100/classes/Kota_Solok.png",
          "bounds": [
            [
              -0.819555,
              100.540988
            ],
            [
              -0.740923,
              100.68585
            ]
          ],
          "width": 1610,
          "height": 874
        },
        "Lima_Puluh_Kota": {
          "slug": "Lima_Puluh_Kota",
          "name": "Lima Puluh Kota",
          "path": "flood_layers/rp100/classes/Lima_Puluh_Kota.png",
          "bounds": [
            [
              -0.371414,
              100.264422
            ],
            [
              0.424939,
              100.865097
            ]
          ],
          "width": 2317,
          "height": 3072
        },
        "Padang_Pariaman": {
          "slug": "Padang_Pariaman",
          "name": "Padang Pariaman",
          "path": "flood_layers/rp100/classes/Padang_Pariaman.png",
          "bounds": [
            [
              -0.876142,
              99.961641
            ],
            [
              -0.320442,
              100.458572
            ]
          ],
          "width": 2747,
          "height": 3072
        },
        "Pasaman": {
          "slug": "Pasaman",
          "name": "Pasaman",
          "path": "flood_layers/rp100/classes/Pasaman.png",
          "bounds": [
            [
              -0.112348,
              99.742913
            ],
            [
              0.907278,
              100.354061
            ]
          ],
          "width": 1841,
          "height": 3072
        },
        "Pasaman_Barat": {
          "slug": "Pasaman_Barat",
          "name": "Pasaman Barat",
          "path": "flood_layers/rp100/classes/Pasaman_Barat.png",
          "bounds": [
            [
              -0.182629,
              99.166614
            ],
            [
              0.552607,
              100.065758
            ]
          ],
          "width": 3072,
          "height": 2512
        },
        "Pesisir_Selatan": {
          "slug": "Pesisir_Selatan",
          "name": "Pesisir Selatan",
          "path": "flood_layers/rp100/classes/Pesisir_Selatan.png",
          "bounds": [
            [
              -2.479828,
              100.29488
            ],
            [
              -0.95779,
              101.293716
            ]
          ],
          "width": 2015,
          "height": 3072
        },
        "Solok": {
          "slug": "Solok",
          "name": "Solok",
          "path": "flood_layers/rp100/classes/Solok.png",
          "bounds": [
            [
              -1.330084,
              100.425481
            ],
            [
              -0.531293,
              101.263134
            ]
          ],
          "width": 3072,
          "height": 2930
        },
        "Solok_Selatan": {
          "slug": "Solok_Selatan",
          "name": "Solok Selatan",
          "path": "flood_layers/rp100/classes/Solok_Selatan.png",
          "bounds": [
            [
              -1.725874,
              100.887431
            ],
            [
              -1.003965,
              101.673248
            ]
          ],
          "width": 3072,
          "height": 2823
        },
        "Tanah_Datar": {
          "slug": "Tanah_Datar",
          "name": "Tanah Datar",
          "path": "flood_layers/rp100/classes/Tanah_Datar.png",
          "bounds": [
            [
              -0.660165,
              100.312594
            ],
            [
              -0.277878,
              100.84994
            ]
          ],
          "width": 3072,
          "height": 2186
        }
      },
      "depth": {
        "Kepulauan_Mentawai": {
          "slug": "Kepulauan_Mentawai",
          "name": "Kepulauan Mentawai",
          "path": "flood_layers/rp100/depth/Kepulauan_Mentawai.png",
          "bounds": [
            [
              -3.575282,
              98.595357
            ],
            [
              -0.905104,
              100.786112
            ]
          ],
          "width": 2518,
          "height": 3072
        },
        "Agam": {
          "slug": "Agam",
          "name": "Agam",
          "path": "flood_layers/rp100/depth/Agam.png",
          "bounds": [
            [
              -0.479575,
              99.770141
            ],
            [
              -0.029845,
              100.54433
            ]
          ],
          "width": 3072,
          "height": 1785
        },
        "Kota_Bukittinggi": {
          "slug": "Kota_Bukittinggi",
          "name": "Kota Bukittinggi",
          "path": "flood_layers/rp100/depth/Kota_Bukittinggi.png",
          "bounds": [
            [
              -0.326084,
              100.332179
            ],
            [
              -0.270523,
              100.408363
            ]
          ],
          "width": 846,
          "height": 617
        },
        "Kota_Padang_Panjang": {
          "slug": "Kota_Padang_Panjang",
          "name": "Kota Padang Panjang",
          "path": "flood_layers/rp100/depth/Kota_Padang_Panjang.png",
          "bounds": [
            [
              -0.491983,
              100.364819
            ],
            [
              -0.448695,
              100.437988
            ]
          ],
          "width": 813,
          "height": 481
        },
        "Kota_Pariaman": {
          "slug": "Kota_Pariaman",
          "name": "Kota Pariaman",
          "path": "flood_layers/rp100/depth/Kota_Pariaman.png",
          "bounds": [
            [
              -0.676671,
              100.074082
            ],
            [
              -0.548601,
              100.186645
            ]
          ],
          "width": 1248,
          "height": 1420
        },
        "Kota_Payakumbuh": {
          "slug": "Kota_Payakumbuh",
          "name": "Kota Payakumbuh",
          "path": "flood_layers/rp100/depth/Kota_Payakumbuh.png",
          "bounds": [
            [
              -0.277465,
              100.581923
            ],
            [
              -0.18358,
              100.68617
            ]
          ],
          "width": 1157,
          "height": 1042
        },
        "Kota_Padang": {
          "slug": "Kota_Padang",
          "name": "Kota Padang",
          "path": "flood_layers/rp100/depth/Kota_Padang.png",
          "bounds": [
            [
              -1.13758,
              100.137288
            ],
            [
              -0.725502,
              100.566188
            ]
          ],
          "width": 3072,
          "height": 2952
        },
        "Kota_Solok": {
          "slug": "Kota_Solok",
          "name": "Kota Solok",
          "path": "flood_layers/rp100/depth/Kota_Solok.png",
          "bounds": [
            [
              -0.819555,
              100.540988
            ],
            [
              -0.740923,
              100.68585
            ]
          ],
          "width": 1610,
          "height": 874
        },
        "Padang_Pariaman": {
          "slug": "Padang_Pariaman",
          "name": "Padang Pariaman",
          "path": "flood_layers/rp100/depth/Padang_Pariaman.png",
          "bounds": [
            [
              -0.876142,
              99.961641
            ],
            [
              -0.320442,
              100.458572
            ]
          ],
          "width": 2747,
          "height": 3072
        },
        "Lima_Puluh_Kota": {
          "slug": "Lima_Puluh_Kota",
          "name": "Lima Puluh Kota",
          "path": "flood_layers/rp100/depth/Lima_Puluh_Kota.png",
          "bounds": [
            [
              -0.371414,
              100.264422
            ],
            [
              0.424939,
              100.865097
            ]
          ],
          "width": 2317,
          "height": 3072
        },
        "Pasaman": {
          "slug": "Pasaman",
          "name": "Pasaman",
          "path": "flood_layers/rp100/depth/Pasaman.png",
          "bounds": [
            [
              -0.112348,
              99.742913
            ],
            [
              0.907278,
              100.354061
            ]
          ],
          "width": 1841,
          "height": 3072
        },
        "Pesisir_Selatan": {
          "slug": "Pesisir_Selatan",
          "name": "Pesisir Selatan",
          "path": "flood_layers/rp100/depth/Pesisir_Selatan.png",
          "bounds": [
            [
              -2.479828,
              100.29488
            ],
            [
              -0.95779,
              101.293716
            ]
          ],
          "width": 2015,
          "height": 3072
        },
        "Pasaman_Barat": {
          "slug": "Pasaman_Barat",
          "name": "Pasaman Barat",
          "path": "flood_layers/rp100/depth/Pasaman_Barat.png",
          "bounds": [
            [
              -0.182629,
              99.166614
            ],
            [
              0.552607,
              100.065758
            ]
          ],
          "width": 3072,
          "height": 2512
        },
        "Solok": {
          "slug": "Solok",
          "name": "Solok",
          "path": "flood_layers/rp100/depth/Solok.png",
          "bounds": [
            [
              -1.330084,
              100.425481
            ],
            [
              -0.531293,
              101.263134
            ]
          ],
          "width": 3072,
          "height": 2930
        },
        "Solok_Selatan": {
          "slug": "Solok_Selatan",
          "name": "Solok Selatan",
          "path": "flood_layers/rp100/depth/Solok_Selatan.png",
          "bounds": [
            [
              -1.725874,
              100.887431
            ],
            [
              -1.003965,
              101.673248
            ]
          ],
          "width": 3072,
          "height": 2823
        },
        "Tanah_Datar": {
          "slug": "Tanah_Datar",
          "name": "Tanah Datar",
          "path": "flood_layers/rp100/depth/Tanah_Datar.png",
          "bounds": [
            [
              -0.660165,
              100.312594
            ],
            [
              -0.277878,
              100.84994
            ]
          ],
          "width": 3072,
          "height": 2186
        }
      },
      "index": {
        "Agam": {
          "slug": "Agam",
          "name": "Agam",
          "path": "flood_layers/rp100/index/Agam.png",
          "bounds": [
            [
              -0.479575,
              99.770141
            ],
            [
              -0.029845,
              100.54433
            ]
          ],
          "width": 3072,
          "height": 1785
        },
        "Kota_Bukittinggi": {
          "slug": "Kota_Bukittinggi",
          "name": "Kota Bukittinggi",
          "path": "flood_layers/rp100/index/Kota_Bukittinggi.png",
          "bounds": [
            [
              -0.326084,
              100.332179
            ],
            [
              -0.270523,
              100.408363
            ]
          ],
          "width": 846,
          "height": 617
        },
        "Kepulauan_Mentawai": {
          "slug": "Kepulauan_Mentawai",
          "name": "Kepulauan Mentawai",
          "path": "flood_layers/rp100/index/Kepulauan_Mentawai.png",
          "bounds": [
            [
              -3.575282,
              98.595357
            ],
            [
              -0.905104,
              100.786112
            ]
          ],
          "width": 2518,
          "height": 3072
        },
        "Kota_Padang_Panjang": {
          "slug": "Kota_Padang_Panjang",
          "name": "Kota Padang Panjang",
          "path": "flood_layers/rp100/index/Kota_Padang_Panjang.png",
          "bounds": [
            [
              -0.491983,
              100.364819
            ],
            [
              -0.448695,
              100.437988
            ]
          ],
          "width": 813,
          "height": 481
        },
        "Kota_Pariaman": {
          "slug": "Kota_Pariaman",
          "name": "Kota Pariaman",
          "path": "flood_layers/rp100/index/Kota_Pariaman.png",
          "bounds": [
            [
              -0.676671,
              100.074082
            ],
            [
              -0.548601,
              100.186645
            ]
          ],
          "width": 1248,
          "height": 1420
        },
        "Kota_Payakumbuh": {
          "slug": "Kota_Payakumbuh",
          "name": "Kota Payakumbuh",
          "path": "flood_layers/rp100/index/Kota_Payakumbuh.png",
          "bounds": [
            [
              -0.277465,
              100.581923
            ],
            [
              -0.18358,
              100.68617
            ]
          ],
          "width": 1157,
          "height": 1042
        },
        "Kota_Padang": {
          "slug": "Kota_Padang",
          "name": "Kota Padang",
          "path": "flood_layers/rp100/index/Kota_Padang.png",
          "bounds": [
            [
              -1.13758,
              100.137288
            ],
            [
              -0.725502,
              100.566188
            ]
          ],
          "width": 3072,
          "height": 2952
        },
        "Kota_Solok": {
          "slug": "Kota_Solok",
          "name": "Kota Solok",
          "path": "flood_layers/rp100/index/Kota_Solok.png",
          "bounds": [
            [
              -0.819555,
              100.540988
            ],
            [
              -0.740923,
              100.68585
            ]
          ],
          "width": 1610,
          "height": 874
        },
        "Padang_Pariaman": {
          "slug": "Padang_Pariaman",
          "name": "Padang Pariaman",
          "path": "flood_layers/rp100/index/Padang_Pariaman.png",
          "bounds": [
            [
              -0.876142,
              99.961641
            ],
            [
              -0.320442,
              100.458572
            ]
          ],
          "width": 2747,
          "height": 3072
        },
        "Lima_Puluh_Kota": {
          "slug": "Lima_Puluh_Kota",
          "name": "Lima Puluh Kota",
          "path": "flood_layers/rp100/index/Lima_Puluh_Kota.png",
          "bounds": [
            [
              -0.371414,
              100.264422
            ],
            [
              0.424939,
              100.865097
            ]
          ],
          "width": 2317,
          "height": 3072
        },
        "Pasaman": {
          "slug": "Pasaman",
          "name": "Pasaman",
          "path": "flood_layers/rp100/index/Pasaman.png",
          "bounds": [
            [
              -0.112348,
              99.742913
            ],
            [
              0.907278,
              100.354061
            ]
          ],
          "width": 1841,
          "height": 3072
        },
        "Pesisir_Selatan": {
          "slug": "Pesisir_Selatan",
          "name": "Pesisir Selatan",
          "path": "flood_layers/rp100/index/Pesisir_Selatan.png",
          "bounds": [
            [
              -2.479828,
              100.29488
            ],
            [
              -0.95779,
              101.293716
            ]
          ],
          "width": 2015,
          "height": 3072
        },
        "Pasaman_Barat": {
          "slug": "Pasaman_Barat",
          "name": "Pasaman Barat",
          "path": "flood_layers/rp100/index/Pasaman_Barat.png",
          "bounds": [
            [
              -0.182629,
              99.166614
            ],
            [
              0.552607,
              100.065758
            ]
          ],
          "width": 3072,
          "height": 2512
        },
        "Solok": {
          "slug": "Solok",
          "name": "Solok",
          "path": "flood_layers/rp100/index/Solok.png",
          "bounds": [
            [
              -1.330084,
              100.425481
            ],
            [
              -0.531293,
              101.263134
            ]
          ],
          "width": 3072,
          "height": 2930
        },
        "Solok_Selatan": {
          "slug": "Solok_Selatan",
          "name": "Solok Selatan",
          "path": "flood_layers/rp100/index/Solok_Selatan.png",
          "bounds": [
            [
              -1.725874,
              100.887431
            ],
            [
              -1.003965,
              101.673248
            ]
          ],
          "width": 3072,
          "height": 2823
        },
        "Tanah_Datar": {
          "slug": "Tanah_Datar",
          "name": "Tanah Datar",
          "path": "flood_layers/rp100/index/Tanah_Datar.png",
          "bounds": [
            [
              -0.660165,
              100.312594
            ],
            [
              -0.277878,
              100.84994
            ]
          ],
          "width": 3072,
          "height": 2186
        }
      }
    }
  }
};
