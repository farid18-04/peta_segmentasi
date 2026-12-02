# Peta Masalah Segmentasi 2D — 2D Segmentation Problem Atlas

Status: **PASS_WITH_CONDITIONS** (2026-12-02) — seluruh audit data, integritas referensi, sintaks, uji fungsional lab komputasional, dan uji regresi Tanya Atlas (48/48) lolos tanpa galat; verifikasi visual browser langsung (desktop & mobile) belum dapat dijalankan otomatis karena Chrome remote debugging tidak aktif (`DevToolsActivePort ENOENT`), sehingga perlu inspeksi manual di browser.

## 1. File yang Ditambahkan
- `atlas/masalah/index.html` — Halaman utama modul Peta Masalah Segmentasi 2D (Konstelasi Radial, Pohon Ortogonal, Peta Relasi Lintas Kelompok, Daftar Mobile, Anatomi Penyebab & Evolusi, Lab Kegagalan, Research Explorer, Panel Detail 19 aspek).
- `atlas/masalah/masalah.css` — Gaya editorial ilmiah yang mewarisi token desain dari `atlas/atlas.css` (tema terang/gelap, responsif, `prefers-reduced-motion`).
- `atlas/masalah/data-masalah.js` — Skema pengetahuan terstruktur (`window.MASALAH`) memuat 13 entitas wajib (`problems`, `problem_categories`, `problem_relationships`, `failure_manifestations`, `mechanisms`, `solution_families`, `metrics`, `benchmarks`, `papers`, `claims`, `evidence_links`, `illustrations`, `open_questions`) plus `viz_design_evaluation`. Merujuk ID `TAKSO.N` dan `TAKSO.S` tanpa duplikasi.
- `atlas/masalah/lab-masalah.js` — Laboratorium ilustrasi kegagalan: 6 simulasi komputasional nyata pada citra sintetis 160×100 (derau, kontras/iluminasi, blur, skala/objek kecil, ketidakseimbangan kelas, downsampling spasial) + 1 ilustrasi konseptual kalibrasi/ketidakpastian berlabel eksplisit *"Ilustrasi konseptual, bukan hasil inferensi model"*.
- `atlas/masalah/masalah.js` — Pengendali visualisasi interaktif SVG (zoom, pan, reset, expand/collapse, fullscreen, breadcrumb, pencarian, filter), drawer detail 3 tingkat kedalaman (*Dasar*, *Teknis*, *Riset*, + *Bukti & Sumber*), dan Research Explorer multi-masalah.
- `.agents/skills/*/SKILL.md` — 7 skill lokal (`scientific-literature-verification`, `segmentation-problem-taxonomy`, `scientific-data-visualization`, `segmentation-failure-illustration`, `evidence-grounded-research-gap`, `ui-ux-design`, `browser-regression-testing`).

## 2. File Existing yang Disentuh
- `atlas/index.html` — Hanya menambahkan satu tautan menu `Peta Masalah` (`<a href="masalah/index.html">Peta Masalah</a>`) pada navigasi atas. Tidak ada fitur, desain, skrip, atau data lama yang diubah atau dihapus.

## 3. Ringkasan Cakupan Masalah & Bukti
- **Kelompok masalah:** 12 kelompok (`A`–`K` dari seed taxonomy + kelompok tambahan **`L`: Foundation Model, Promptable & Open-Ended** berdasarkan literatur 2023–2026).
- **Jumlah masalah:** **36 masalah** (`34 Terverifikasi` dengan ≥2 sumber independen termasuk jurnal bereputasi; `2 Kandidat` — `H2` Adversarial Robustness dan `H3` Compound Shifts & Resolution Changes — ditandai transparan karena dukungan jurnal primer khusus masih terbatas).
- **Relasi lintas kelompok:** **20 relasi bertipe** (`15 Empirically supported`, `5 Hypothesis` ditandai garis putus-putus).
- **Artikel diperiksa dalam modul:** **29 entri** (`papers`, termasuk 7 rujukan wajib + artikel jurnal bereputasi IEEE TPAMI, IJCV, Nature Methods, Nature Machine Intelligence, IEEE TMI, Medical Image Analysis, Machine Learning, Artificial Intelligence Review, IEEE Access, IEEE TVCG, Proteomics, JVLC, ditambah pelengkap konferensi CVPR/IJCNN dan preprint berlabel jujur).
- **Kedalaman pemeriksaan (jujur):** 1 *Full-text reviewed* (`YU23`), 9 *Abstract reviewed*, 19 *Metadata verified* (DOI & identitas penerbit terverifikasi; tidak ada angka eksperimen atau kuartil yang dikarang).

## 4. Keputusan Desain Visualisasi
- Mempertahankan arsitektur existing **zero-dependency** (HTML/CSS/vanilla JS + SVG/Canvas) tanpa menambah bundler atau CDN pihak ketiga.
- Berlandaskan Burch dkk. (IEEE TVCG 2011), Wang dkk. (Proteomics 2015), dan Nguyen dkk. (JVLC 2018): **Konstelasi Radial** dipilih sebagai identitas visual utama dengan *progressive disclosure* (hanya 12 kelompok terbuka awal), dilengkapi **Pohon Ortogonal** (label 100% horizontal untuk pembacaan hierarki cepat), **Peta Relasi Terfilter**, dan **Daftar Responsif Mobile**.
- Ukuran simpul dibuat seragam agar tidak mengodekan peringkat kepentingan yang belum memiliki dasar kuantitatif.

## 5. Hasil Pengujian
- `node -c` pada `data-masalah.js`, `lab-masalah.js`, `masalah.js`: **0 galat sintaks**.
- Audit integritas skema & referensi (`MASALAH` ↔ `TAKSO.N`): **`AUDIT_ERR: 0 []`**.
- Uji fungsional 7 mode `LabMasalah.run(...)` via Node: seluruh 7 mode lolos dan menghasilkan metrik valid.
- Uji regresi existing `node atlas/tanya/uji.cjs`: **48/48 lolos, 0 gagal**.
- **Keterbatasan audit:** Pemeriksaan visual browser langsung (Chrome DevTools) terhambat karena remote debugging tidak aktif (`DevToolsActivePort ENOENT`).

## 6. Cara Memperbarui Peta
1. Tambah atau perbarui sumber di `papers` pada `atlas/masalah/data-masalah.js` (isi lengkap 3 dimensi: `source_type`, `inspection_depth`, `claim_status`, dan DOI/URL).
2. Tambah masalah baru di `problems` atau relasi baru di `problem_relationships` menggunakan ID stabil; rujuk keluarga metode melalui ID `TAKSO.N` yang sudah ada.
3. Jalankan uji sintaks (`node -c`) dan skrip audit integritas referensi sebelum commit atau deploy.
