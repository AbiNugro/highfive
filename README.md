# High Five Memory Archive

Album kenangan interaktif berbasis Next.js dengan login personal, 16 slide cerita, pilihan bahasa Inggris/Korea, guestbook, musik latar, dan galeri foto penutup.

## Menjalankan project

```bash
npm install
copy .env.example .env.local
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Isi `.env.local` dengan Project URL dan Secret Key dari Supabase. Secret Key hanya digunakan oleh Route Handler di server dan tidak boleh diberi prefix `NEXT_PUBLIC_`.

Sebelum menjalankan versi yang mengizinkan satu orang mengirim guestbook berkali-kali, jalankan migrasi berikut melalui Supabase SQL Editor:

```text
supabase/migrations/20260818_allow_multiple_guestbook_messages.sql
```

Migrasi tersebut mempertahankan semua pesan yang sudah ada, menghapus batas satu pesan per penerima, lalu menambahkan indeks untuk membaca riwayat pesan dengan efisien.

## Struktur penting

- `components/memory/` — komponen login, slide, guestbook, audio, dan galeri.
- `data/memories.ts` — isi slide bahasa Inggris dan konfigurasi lagu.
- `data/localization.ts` — terjemahan bahasa Korea dan teks antarmuka.
- `data/recipients.ts` — tipe data dan penyusun pesan personal dari Supabase.
- `app/api/auth/` — login/logout, pemulihan sesi, dan pembuatan session cookie.
- `app/api/guestbook/` — penyimpanan setiap kiriman sebagai pesan guestbook baru.
- `lib/supabase/admin.ts` — Supabase client khusus server.
- `supabase/migrations/` — perubahan skema yang dijalankan lewat Supabase SQL Editor.
- `public/photos/login/` — tiga foto portrait untuk kolase login.
- `public/photos/finale/` — dua puluh foto landscape untuk empat baris galeri penutup.
- `public/audio/With.mp3` — musik latar.

## Pemeriksaan sebelum deploy

```bash
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

Test E2E memvalidasi akses finale publik tanpa login, penguncian navigasi
finale publik, login normal ke slide pertama, dan alur guestbook menuju finale.
Respons API di-mock sehingga test tidak memerlukan kredensial Supabase.

Login, pesan personal, session, dan guestbook menggunakan tabel Supabase melalui Route Handler server. Jangan pernah memasukkan `SUPABASE_SECRET_KEY` ke kode browser atau memberi variabel tersebut prefix `NEXT_PUBLIC_`.
