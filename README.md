# Dapur Seri — Laman Demo Katering & WhatsApp

Laman demo satu halaman (*mobile-first* dan ringan) untuk bisnes katering di Malaysia. Direka untuk membantu pelanggan membandingkan pakej contoh dan terus menyemak kekosongan tarikh melalui WhatsApp.

> **Notis Demo:** Semua harga, alamat, gambar hidangan dan nombor WhatsApp dalam repo ini ialah maklumat contoh sahaja.

## Struktur Projek

```text
.
├── package.json
├── server.mjs          # Pelayan statik tempatan (melayan folder www/)
└── www/
    ├── index.html      # Halaman utama
    ├── styles.css      # Gaya responsif (krim, hijau gelap & aksen hangat)
    ├── app.js          # Logik pemilihan pakej & pautan WhatsApp siap isi
    ├── config.js       # Fail konfigurasi tunggal untuk setiap klien
    └── assets/         # Gambar contoh hidangan
```

## Cara Tukar Maklumat untuk Klien Baharu

Sunting fail `www/config.js` sahaja untuk menukar:
- Nama bisnes (`businessName`)
- Nombor WhatsApp (`whatsappNumber` & `whatsappDisplay`)
- Kawasan servis & lokasi Google Maps (`serviceAreaDetail`, `location`)
- Senarai pakej, harga contoh, minimum pax dan menu ringkas (`packages`)
- Galeri hidangan (`gallery`) dan Soalan Lazim (`faqs`)

## Cara Menjalankan Secara Tempatan

```bash
npm run dev
```

Kemudian buka `http://127.0.0.1:4173` pada pelayar web.
