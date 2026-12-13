# LAC OfflineXP

Situs informasi statis berbahasa Indonesia tentang Windows XP dengan tampilan yang terinspirasi antarmuka klasiknya.

## Menjalankan secara lokal

Jalankan server HTTP sederhana dari folder repository:

```sh
python3 -m http.server 8000
```

Buka `http://localhost:8000` di browser. Server diperlukan agar modul JavaScript dan `data/content.json` dapat dimuat dengan benar.

## Struktur

- `index.html`, `pages/` - beranda dan halaman informasi
- `css/` - reset, tema, dan komponen antarmuka
- `js/` - bootstrap aplikasi, layout, konten, dan interaksi
- `data/content.json` - teks halaman dan menu
- `config/site.yml` - metadata serta batas distribusi
- `Icon/icon.png` - ikon proyek yang sudah ada

Situs ini tidak menyediakan media ISO Windows XP atau product key. Gunakan media dan lisensi yang berhak Anda gunakan. Windows XP telah berakhir masa dukungannya; gunakan hanya dalam lingkungan terisolasi.
