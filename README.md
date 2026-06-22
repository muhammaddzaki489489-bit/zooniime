# ZoAnime — Web Streaming Anime (1 Project Vercel)

Versi ini menyatukan frontend & backend jadi **satu project Vercel**:

```
zoanime-vercel/
├── index.html, style.css, script.js, config.js   ← frontend statis (di root)
├── api/                                            ← backend, tiap file = 1 serverless function
│   ├── _scraper.js        (bukan route — class scraper asli)
│   ├── _utils.js          (bukan route — helper CORS & error handling)
│   ├── index.js           → GET /api
│   ├── home/[[page]].js   → GET /api/home/:page?
│   ├── terbaru/[[page]].js→ GET /api/terbaru/:page?
│   ├── ongoing/[[page]].js→ GET /api/ongoing/:page?
│   ├── complete/[[page]].js → GET /api/complete/:page?
│   ├── jadwal-rilis/index.js → GET /api/jadwal-rilis
│   ├── genre/[slug]/[[page]].js → GET /api/genre/:slug/:page?
│   ├── search/[query]/[[page]].js → GET /api/search/:query/:page?
│   ├── detail/[slug].js   → GET /api/detail/:slug
│   └── episode/[slug].js  → GET /api/episode/:slug
├── package.json
└── vercel.json
```

File yang diawali underscore (`_scraper.js`, `_utils.js`) **bukan route** — Vercel mengabaikannya sebagai endpoint, hanya dipakai sebagai modul yang di-`require()` oleh route lain.

## Cara Deploy

### Opsi A — lewat Vercel CLI
```bash
npm install -g vercel   # sekali saja, kalau belum ada
cd zoanime-vercel
vercel                  # ikuti instruksi login & pilih project
vercel --prod           # deploy ke production
```

### Opsi B — lewat dashboard Vercel (vercel.com)
1. Push folder ini ke repo GitHub/GitLab.
2. Di dashboard Vercel: **Add New → Project → Import** repo tersebut.
3. Framework Preset: pilih **Other** (karena ini bukan Next.js/dst).
4. Build Command & Output Directory boleh dikosongkan — Vercel otomatis
   mengenali `api/` sebagai serverless functions dan men-serve file statis
   di root (`index.html`, dst) langsung.
5. Klik **Deploy**.

Setelah deploy, frontend otomatis memanggil API di domain yang sama
(`https://nama-project.vercel.app/api/...`) karena `config.js` memakai
path relatif `/api`, bukan `localhost`.

## Coba di lokal sebelum deploy (opsional)

```bash
npm install -g vercel
cd zoanime-vercel
npm install
vercel dev
```
Ini menjalankan frontend + semua serverless function sekaligus di
`http://localhost:3000`, persis meniru perilaku production.

## Kenapa error 404 sebelumnya terjadi

Versi project sebelumnya memisahkan backend (Express biasa, perlu proses
yang terus menyala) dari frontend (statis). Saat hanya folder frontend yang
di-deploy ke Vercel, `config.js` masih menunjuk ke `http://localhost:3000`
— alamat itu merujuk ke perangkat pengunjung, bukan server Anda, sehingga
tidak pernah terhubung, dan struktur foldernya juga tidak sesuai konvensi
Vercel. Versi ini menggabungkan keduanya jadi satu project sehingga tidak
ada lagi masalah seperti itu.

## Catatan

- Scraper mengambil data langsung dari `nontonanimex.com`. Jika struktur
  HTML situs itu berubah, selector di `api/_scraper.js` mungkin perlu
  disesuaikan.
- Fungsi serverless Vercel punya batas waktu eksekusi; `vercel.json` di
  project ini menaikkannya jadi 30 detik per request untuk mengakomodasi
  proses scraping yang kadang butuh beberapa kali percobaan (retry).
- Tidak ada video atau berkas yang dihosting oleh proyek ini — semua
  tautan diarahkan ke server pihak ketiga.
