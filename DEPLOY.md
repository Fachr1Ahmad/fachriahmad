# Deploy ke Vercel (gratis, tanpa kartu) + fachri.is-a.dev

Situs berjalan di **Vercel Hobby**. Database-nya **Neon Postgres**, foto disimpan di **Vercel Blob**, dan email dikirim lewat **Resend**. Keempatnya punya paket gratis yang tidak meminta kartu.

```
Pengunjung ──HTTPS──> Vercel (Next.js, region Singapore)
                         ├── Neon Postgres   (projects, posts, pesan, akun admin)
                         ├── Vercel Blob     (foto)
                         └── Resend          (email notifikasi pesan baru)
```

## 1. Taruh kode di GitHub

Vercel men-deploy dari repository GitHub.

1. Buat repository baru di <https://github.com/new>, misalnya `ahmad-port-next`. Boleh **Private**.
2. Dari folder proyek:

   ```powershell
   git init -b main
   git add .
   git commit -m "Portfolio on Next.js"
   git remote add origin https://github.com/Fachr1Ahmad/ahmad-port-next.git
   git push -u origin main
   ```

`.env.local`, `.pglite/`, dan `public/dev-media/` sudah ada di `.gitignore`, jadi tidak ikut ter-upload.

## 2. Buat proyek di Vercel

1. Daftar di <https://vercel.com/signup> dengan **Continue with GitHub**, lalu pilih paket **Hobby**.
2. Klik **Add New… → Project**, lalu **Import** repository tadi.
3. Framework terdeteksi otomatis sebagai Next.js. **Jangan klik Deploy dulu**: buka **Environment Variables** dan isi:

   | Name | Value |
   |---|---|
   | `SESSION_SECRET` | String acak minimal 32 karakter. Buat dengan `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"` |
   | `NEXT_PUBLIC_SITE_URL` | `https://fachri.is-a.dev` (sementara boleh pakai URL `*.vercel.app`) |
   | `MAIL_FROM_ADDRESS` | `onboarding@resend.dev` |
   | `MAIL_FROM_NAME` | `Fachri Ahmad` |
   | `RESEND_API_KEY` | API key dari <https://resend.com/api-keys> (boleh diisi belakangan) |

4. Klik **Deploy**. Deploy pertama **akan gagal** karena database belum ada. Itu normal. Lanjut ke langkah 3.

## 3. Sambungkan database dan penyimpanan foto

Masih di proyek Vercel, buka tab **Storage**:

1. **Create Database → Neon (Serverless Postgres)**. Pilih paket **Free** dan region **Singapore**. Vercel otomatis menambahkan `DATABASE_URL` dan `DATABASE_URL_UNPOOLED`.
2. **Create → Blob**. Beri nama, misalnya `portfolio-media`. Vercel otomatis menambahkan `BLOB_READ_WRITE_TOKEN`.
3. Buka tab **Deployments**, klik **⋯** pada deploy terakhir, lalu **Redeploy**.

Setiap deploy menjalankan `vercel-build`, yaitu menerapkan migrasi database lalu build. Tabel dibuat otomatis.

## 4. Pindahkan konten dari versi Rust

Langkah ini dilakukan sekali, dari laptop, ke database yang masih kosong.

1. Di Vercel, buka **Settings → Environment Variables**, lalu salin nilai `DATABASE_URL_UNPOOLED` dan `BLOB_READ_WRITE_TOKEN`.
2. Buat file `.env.production.local` di folder proyek (sudah di-ignore git):

   ```
   DATABASE_URL=<isi DATABASE_URL_UNPOOLED>
   BLOB_READ_WRITE_TOKEN=<isi token Blob>
   ```

3. Jalankan:

   ```powershell
   npx tsx --env-file=.env.production.local scripts/import-sqlite.ts
   ```

   Skrip ini menyalin user admin (password tetap sama), foto (diunggah ke Blob), projects, posts, experiences, skills, dan pesan.
4. Hapus `.env.production.local` setelah selesai.

Kalau ingin mulai dari kosong, jalankan ini saja untuk membuat akun admin:

```powershell
npx tsx --env-file=.env.production.local scripts/create-admin.ts --email fachriahmad1401@gmail.com
```

## 5. Pasang domain fachri.is-a.dev

1. Di Vercel, buka **Settings → Domains**, lalu tambahkan `fachri.is-a.dev`. Vercel akan menampilkan record DNS yang dibutuhkan, biasanya CNAME ke `cname.vercel-dns.com`.
2. Fork <https://github.com/is-a-dev/register> dan tambahkan `domains/fachri.json`. **Cek format terbaru di README repo mereka**, kurang lebih:

   ```json
   {
       "owner": { "username": "Fachr1Ahmad" },
       "records": { "CNAME": "cname.vercel-dns.com" }
   }
   ```

3. Buat Pull Request dan tunggu disetujui. Setelah aktif, Vercel memasang HTTPS otomatis.
4. Pastikan `NEXT_PUBLIC_SITE_URL` sudah `https://fachri.is-a.dev`, lalu Redeploy.

## Update berikutnya

Cukup `git push`. Vercel otomatis build dan deploy. Kalau skema database berubah:

```powershell
npm run db:generate   # buat file migrasi baru di drizzle/
git add drizzle; git commit -m "..."; git push
```

Migrasi dijalankan otomatis saat deploy.

## Batas paket gratis

- **Vercel Hobby** hanya untuk penggunaan pribadi dan non-komersial. Portfolio pribadi termasuk di sini.
- **Neon Free**: database tidur setelah beberapa menit tanpa pengunjung. Request pertama setelahnya lebih lambat sekitar 0,5–1 detik.
- **Vercel Blob** di Hobby punya kuota penyimpanan dan transfer bulanan yang terbatas, tapi cukup untuk puluhan foto portfolio. Cek pemakaian di tab **Storage**.
- **Resend**: tanpa domain sendiri yang terverifikasi, `onboarding@resend.dev` hanya bisa mengirim ke email yang dipakai mendaftar Resend. Untuk notifikasi ke inbox sendiri, itu sudah cukup.
