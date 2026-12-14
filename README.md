# AI Video Factory — Tahap 1

Fondasi dashboard mobile-first untuk proyek Video AI Otomatis.

## Fitur Tahap 1
- Dashboard responsif untuk HP.
- Form ide video, gaya visual, rasio, durasi, dan bahasa.
- Penyusun prompt produksi.
- Tombol salin prompt.
- Tidak membutuhkan API key dan belum memanggil layanan berbayar.

## Batasan penting
Tahap 1 **belum menghasilkan video**. Ini adalah fondasi antarmuka dan penyusun prompt. Integrasi AI visual/video, audio, render MP4, penyimpanan, serta unduhan akan dibuat dan diuji pada tahap berikutnya.

## Buat repositori GitHub melalui HP
1. Buka https://github.com/new
2. Repository name: `ai-video-factory`
3. Pilih **Public** (agar GitHub Pages gratis dapat digunakan dengan konfigurasi sederhana).
4. Jangan centang Add a README, .gitignore, atau license karena file sudah disediakan.
5. Tekan **Create repository**.
6. Ekstrak ZIP ini. Unggah seluruh isi folder ke repositori, termasuk folder `.github/workflows`.
7. Commit perubahan ke branch `main`.

## Aktifkan GitHub Pages
1. Buka Settings pada repositori.
2. Pilih Pages.
3. Pada Build and deployment, pilih **GitHub Actions**.
4. Workflow `Deploy static site to GitHub Pages` akan berjalan setelah file di-commit.
5. Tunggu sampai workflow selesai hijau. Alamat situs akan tampil pada Settings → Pages.

## Struktur
```
ai-video-factory/
├── .github/
│   └── workflows/
│       └── pages.yml
├── index.html
├── styles.css
├── app.js
├── .nojekyll
├── .gitignore
└── README.md
```

## Tahap berikutnya
Setelah dashboard online dan bisa dibuka dari HP, lanjutkan dengan backend aman dan uji satu penyedia AI yang:
- mengizinkan hasil diunduh,
- biayanya transparan,
- mendukung durasi dan kualitas yang dibutuhkan,
- tidak memerlukan API key di browser.

Jangan pernah menaruh API key di `index.html`, `app.js`, atau repositori publik.
