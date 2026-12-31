# Latihan EMC

Situs latihan simulasi Eduversal Mathematics Competition (kelas 7–8).
Halaman anak di `/`, halaman admin (orang tua) di `/admin`.

- Soal dibuat otomatis dari 117 tipe soal dengan angka acak, jadi setiap set berbeda.
- Data tersimpan di Cloudflare D1 (SQLite). Tabel dibuat otomatis saat pertama dipakai.
- Tanpa framework dan tanpa proses build.

## Menjalankan di komputer sendiri

```powershell
npm install
```

```powershell
npm run dev
```

Buka http://localhost:8787. Kata sandi admin lokal ada di file `.dev.vars`
(`ADMIN_PASSWORD=...`, contoh formatnya di `.dev.vars.example`).

## Memasang ke Cloudflare Pages (tanpa GitHub Actions)

Situs berjalan sebagai proyek Cloudflare Pages `latihan-math` di https://latihan-math.pages.dev.
Deploy dilakukan langsung dari komputer, tidak memakai GitHub Actions.

```powershell
npx wrangler login
```

```powershell
npm run deploy
```

```powershell
npx wrangler pages secret put ADMIN_PASSWORD
```

Perintah terakhir meminta kata sandi admin untuk versi online (ketik sendiri, jangan disimpan di repo);
cukup sekali, kecuali ingin menggantinya.

Halaman statis ada di `public/`, dan semua permintaan `/api/*` ditangani Pages Function di
`functions/api/[[path]].js` yang meneruskan ke `src/worker.js`. Database D1 `latihan-emc` disambungkan
lewat `database_id` di `wrangler.jsonc`.

Menaruh kode di GitHub bersifat opsional. File PDF referensi dan `.dev.vars` sudah dikecualikan di `.gitignore`.

## Aturan nilai

- Tiap soal benar bernilai 10, salah 0 (bisa diubah di admin).
- Bila pilihan ganda salah lebih dari 1 soal, nilai isian ikut dijumlahkan (PG 80 + 1 isian benar = 90).
- Bila pilihan ganda salah paling banyak 1 soal, isian tidak dijumlahkan tetapi menjadi tanda plus:
  90+, 90++, 100+, 100++.

Jumlah soal, batas tanda plus, tingkat kesulitan, topik, dan target harian diatur di `/admin` → Pengaturan.

## Struktur

| Lokasi | Isi |
|---|---|
| `public/js/bank*.js` | Bank soal (templat pembuat soal, gambar SVG, pembahasan) |
| `public/js/app.js` | Halaman latihan anak |
| `public/js/admin.js` | Halaman admin |
| `src/worker.js` | API dan penyimpanan D1 |
| `functions/api/[[path]].js` | Pintu masuk API di Cloudflare Pages |
| `tools/test-bank.js` | Uji otomatis bank soal (`npm test`) |

Menambah tipe soal: tambahkan `add('id', 'topik', tingkat, 'Nama', (r) => ({ q, ans, exp, ... }))`
di salah satu berkas `bank-*.js`, lalu jalankan `npm test`.
