# Peta Bahaya Banjir Provinsi Sumatera Barat (WebGIS)

Portal WebGIS interaktif **100% statis (client-side)** untuk visualisasi hasil pemodelan bahaya banjir 2D hidrodinamika (*Deltares SFINCS v2.4.0 / HydroMT-SFINCS*) dan data validasi survei lapangan pada **16 Kabupaten/Kota di Provinsi Sumatera Barat** (sesuai Renduk Kementerian PPN/Bappenas dan Satgas PRRP Sumatera).

- **Live Portal**: https://abednb.github.io/peta-bahaya-banjir-sumbar/

## Fitur Utama
- **Layer Bahaya Banjir (RP100 — 16 Kab/Kota)**: *Potensi Genangan Banjir*, *Indeks Bahaya Banjir* (Fuzzy Large 0–1), dan *Kelas Bahaya Banjir* (Perka BNPB No. 02/2012) dengan kontrol transparansi dan filter wilayah.
- **Survei Validasi Lapangan**: 324 titik banjir terverifikasi lengkap dengan galeri foto HD (lightbox zoom/rotate) dan filter per Kabupaten/Kota serta kelas kedalaman.
- **Batas Administrasi**: Kabupaten/Kota, Kecamatan, dan Desa/Kelurahan/Nagari.
- **Basemap**: Google Hybrid, Rupabumi Indonesia (BIG), Google Satellite/Maps, ESRI World Imagery, OpenStreetMap, dan CartoDB Dark.
- **Tools Spasial (Client-Side)**: Upload layer (Shapefile `.zip`, GeoJSON, KML, KMZ, CSV, GeoTIFF), Identify (DD/DMS + Administrasi + Nilai Bahaya), Ukur Jarak/Luas geodesik, Clip Vektor & Raster (+ Ringkasan Luas Perka BNPB & ekspor GeoTIFF `.tif`), Overlay Poligon, Hitung Geometri, Query Atribut, dan Ekspor Multi-Format.
- **Simulasi 3D Banjir & Bangunan — Kota Padang (Pilot)**: Visualisasi 3D topografi (MapLibre GL JS + AWS Terrarium DEM) dipadukan dengan **318.040 bangunan 3D LoD1 TUM GlobalBuildingAtlas** (`PMTiles`) dan animasi perambatan banjir 0–48 jam (*SFINCS RP100*), lengkap dengan garis tinggi muka air naik di dinding bangunan dan hidrograf per bangunan.

## Disclaimer
Informasi pada peta ini ditujukan sebagai acuan indikatif perencanaan tata ruang, pengkajian risiko bencana, mitigasi, dan kesiapsiagaan tingkat provinsi sesuai Perka BNPB No. 02 Tahun 2012, dan terbatas pada bahaya banjir luapan sungai (*fluvial flood*), tidak termasuk banjir bandang dan banjir pesisir/rob.
