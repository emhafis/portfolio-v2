# Admin CMS Login

Panel admin tersedia di `/admin` dan dilindungi oleh session cookie `httpOnly`.

## 1. Setup pertama kali

Jalankan dari root project:

```bash
npm run admin:setup
```

Script akan meminta:

- Email admin
- Password admin (minimal 8 karakter)
- Konfirmasi password

Lalu script menulis konfigurasi berikut ke `.env.local`:

| Variable | Keterangan |
| --- | --- |
| `ADMIN_EMAIL` | Email untuk login |
| `ADMIN_PASSWORD_HASH` | Hash password `scrypt` (bukan password asli) |
| `SESSION_SECRET` | Secret acak untuk menandatangani token session |

`.env.local` tidak ikut di-commit. `.env.example` hanya berisi contoh format.

## 2. Menjalankan aplikasi

```bash
npm run dev
```

Buka:

- Login: `http://localhost:3000/admin/login`
- Dashboard: `http://localhost:3000/admin`

## 3. Login dan logout

- Masukkan email dan password yang dibuat saat setup.
- Jika berhasil, browser mendapat cookie session selama 7 hari.
- Logout melalui tombol **Logout** di header dashboard.
- Session diverifikasi di dua lapis: `proxy.ts` untuk redirect cepat dan layout server untuk proteksi tambahan.

## 4. Mengganti email/password admin

Jalankan ulang:

```bash
npm run admin:setup
```

Script akan memperbarui nilai di `.env.local`. Restart `npm run dev` setelah mengganti konfigurasi. Session lama otomatis tidak valid jika email admin berubah.

## 5. Troubleshooting

**Muncul pesan "Login admin belum dikonfigurasi"**

Pastikan `.env.local` ada dan berisi `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, serta `SESSION_SECRET`. Jalankan `npm run admin:setup` jika belum.

**Login selalu gagal**

Pastikan email sama persis dengan `ADMIN_EMAIL` (tidak peka huruf besar/kecil) dan password sesuai. Jika lupa password, jalankan ulang `npm run admin:setup`.

**Dashboard redirect ke halaman login terus**

Pastikan cookie tidak diblokir browser, `SESSION_SECRET` tidak berubah-ubah, dan jam sistem berada pada waktu yang benar. Session juga menggunakan flag `secure` saat production sehingga harus diakses lewat HTTPS.

**Halaman admin tidak bisa diakses dari production**

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, dan `SESSION_SECRET` pada environment hosting. Jangan pernah commit `.env.local` atau nilai secret ke repository.
