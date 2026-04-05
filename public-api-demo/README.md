# Qur'an Web - Aplikasi Al-Quran Digital

Aplikasi web interaktif untuk membaca Al-Quran dengan menggunakan API publik dari https://equran.id/.

## Fitur Utama

✨ **Daftar Surah Lengkap** - Menampilkan semua 114 surah Al-Quran  
📖 **Tampilan Detail Surah** - Lihat ayat-ayat dengan teks Arab dan terjemahan Indonesia  
🎨 **Desain Modern** - Interface yang menarik dengan sidebar navigasi  
⚡ **Real-time API Calls** - Data diambil langsung dari API equran.id  

## Struktur File

```
public-api-demo/
├── index.html      # Struktur HTML dengan sidebar dan main content
├── style.css       # Styling modern dan responsif
├── script.js       # Logika JavaScript untuk memanggil API
└── README.md       # Dokumentasi proyek
```

## Cara Menggunakan

1. **Buka File** - Buka `index.html` di browser
2. **Pilih Surah** - Klik surah dari daftar di sidebar kiri
3. **Baca Ayat** - Lihat ayat-ayat dengan terjemahan Indonesia
4. **Navigasi** - Gunakan tombol "Kembali" untuk kembali ke dashboard

## Teknologi yang Digunakan

- **HTML5** - Struktur halaman
- **CSS3** - Styling dan layout
- **JavaScript (Vanilla)** - Memanggil API dan manipulasi DOM
- **API Public** - https://equran.id/api/surat

## Endpoint API yang Digunakan

- `GET /api/surat` - Mendapatkan daftar semua surah
- `GET /api/surat/{nomor}` - Mendapatkan detail surah dan ayat-ayatnya

## Catatan

- Aplikasi ini berjalan sepenuhnya di client-side
- Tidak ada server backend yang diperlukan
- Bisa dibuka langsung dari file lokal atau dihost di web server
- Data diambil secara real-time dari API equran.id