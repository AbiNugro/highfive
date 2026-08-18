# High Five Memory Archive

Album kenangan interaktif berbasis Next.js dengan login personal, 16 slide cerita, pilihan bahasa Inggris/Korea, guestbook, musik latar, dan galeri foto penutup.

## Menjalankan project

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Struktur penting

- `components/memory/` — komponen login, slide, guestbook, audio, dan galeri.
- `data/memories.ts` — isi slide bahasa Inggris dan konfigurasi lagu.
- `data/localization.ts` — terjemahan bahasa Korea dan teks antarmuka.
- `data/recipients.ts` — profil login dan pesan personal tiap penerima.
- `public/audio/With.mp3` — musik latar.

## Pemeriksaan sebelum deploy

```bash
npm run lint
npm run build
```

Login saat ini hanya merupakan gerbang UI di sisi browser. Jangan menganggap username atau password di `data/recipients.ts` sebagai rahasia keamanan. Hubungkan autentikasi dan penyimpanan pesan ke backend sebelum memakai data sensitif.
