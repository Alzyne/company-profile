# Karsa Digital — Contoh Web Company Profile

Website company profile statis sederhana yang siap disesuaikan dan di-deploy ke **GitHub Pages**.

## Struktur Berkas

- `index.html` — Struktur utama halaman (Hero, Tentang, Layanan, Portofolio, Kontak)
- `styles.css` — Gaya responsif dan variabel tema
- `main.js` — Menu mobile, filter portofolio, salin email, dan validasi formulir contoh
- `favicon.svg` — Ikon situs
- `.nojekyll` — Melewati proses Jekyll pada GitHub Pages
- `.github/workflows/deploy.yml` — Workflow deployment otomatis ke GitHub Pages saat push ke `main`

## Pratinjau Lokal

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080`.

## Deploy ke GitHub Pages

1. Buat repository baru (Public) di GitHub dan push branch `main`.
2. Buka **Settings → Pages** pada repository GitHub Anda.
3. Pada **Source**, pilih **GitHub Actions** (atau **Deploy from a branch** → `main` / `/ (root)`).
4. Workflow `Deploy Company Profile to GitHub Pages` akan otomatis menerbitkan situs Anda.
