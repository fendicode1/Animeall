# 🎬 StreamNimeOnline - Website Streaming Anime

Website streaming anime dengan teknologi web scraping untuk mengambil data anime secara dinamis dari sumber online.

## ✨ Fitur Utama

- 📺 **List Anime & Episode** - Katalog anime lengkap dengan informasi detail
- ▶️ **Player Streaming** - Embed player untuk menonton anime
- ⚡ **Tampilan Ringan** - Interface yang cepat dan responsif
- 🔓 **Tanpa API Resmi** - Menggunakan web scraping
- 🔍 **Fitur Pencarian** - Cari anime berdasarkan judul atau genre

## 🛠️ Teknologi yang Digunakan

| Aspek | Teknologi |
|-------|-----------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js, Express.js |
| **Web Scraping** | Cheerio, Axios |
| **Utilities** | CORS, Morgan, Dotenv |

## 📋 Prerequisites

Sebelum memulai, pastikan Anda memiliki:
- Node.js v14+ dan npm
- Git

## 🚀 Instalasi & Setup

### 1. Clone Repository
```bash
git clone https://github.com/fendicode1/StreamNimeOnline.git
cd StreamNimeOnline
```

### 2. Setup Backend
```bash
cd backend
npm install
```

### 3. Setup Frontend
Frontend sudah siap, tidak memerlukan instalasi tambahan.

### 4. Buat File .env (Backend)
```bash
cd backend
echo "PORT=5000
NODE_ENV=development" > .env
```

### 5. Jalankan Backend
```bash
cd backend
npm start
# atau untuk development dengan auto-reload:
npm run dev
```

Backend akan berjalan di: `http://localhost:5000`

### 6. Buka Frontend
Buka file `frontend/index.html` di browser, atau:
```bash
# Jika Anda ingin serve dengan HTTP server
cd frontend
# Gunakan live server atau python -m http.server
```

## 📁 Struktur Project

```
StreamNimeOnline/
├── backend/
│   ├── server.js              # Main server file
│   ├── package.json           # Dependencies
│   ├── config/
│   │   └── config.js          # Configuration
│   ├── routes/                # API routes
│   ├── controllers/           # Route handlers
│   ├── services/
│   │   └── scraper.js         # Web scraping logic
│   └── middlewares/           # Custom middlewares
├── frontend/
│   ├── index.html             # Home page
│   ├── css/
│   │   └── style.css          # Styling
│   ├── js/
│   │   ├── api.js             # API client
│   │   └── main.js            # Main logic
│   └── pages/
│       └── player.html        # Video player page
└── README.md
```

## 📡 API Endpoints

### Anime
- `GET /api/anime` - Dapatkan semua anime
- `GET /api/anime/:id` - Dapatkan detail anime
- `GET /api/anime/search/:query` - Cari anime

### Episodes
- `GET /api/episodes/anime/:animeId` - Dapatkan episode anime
- `GET /api/episodes/anime/:animeId/episode/:episodeNumber` - Detail episode

### Stream
- `GET /api/stream/:animeId/:episodeNumber` - Dapatkan link stream

## 🎨 Customization

### Mengganti Sumber Scraping
Edit file `backend/services/scraper.js`:
```javascript
static async fetchAllAnime() {
    const response = await axios.get('YOUR_ANIME_SOURCE_URL', {
        timeout: config.REQUEST_TIMEOUT
    });
    const $ = cheerio.load(response.data);
    // Parse data sesuai struktur HTML sumber
    return animeData;
}
```

### Styling
Ubah variabel CSS di `frontend/css/style.css`:
```css
:root {
    --primary-color: #ff6b6b;
    --secondary-color: #4ecdc4;
    --dark-bg: #1a1a2e;
    --light-bg: #16213e;
    --text-color: #eee;
    --accent-color: #ffd93d;
}
```

## ⚙️ Environment Variables

Backend memerlukan `.env` file dengan:
```
PORT=5000
NODE_ENV=development
```

## 🐛 Troubleshooting

### Backend tidak connect ke Frontend
1. Pastikan backend berjalan di port 5000
2. Check CORS di `backend/server.js`
3. Pastikan URL API di `frontend/js/api.js` benar

### Data tidak muncul
1. Periksa browser console untuk error
2. Periksa backend logs
3. Pastikan sumber web scraping masih aktif

### CORS Error
Pastikan middleware CORS sudah dikonfigurasi:
```javascript
app.use(cors());
```

## 📝 Lisensi

MIT License - bebas untuk digunakan dan dimodifikasi

## 🤝 Kontribusi

Kontribusi sangat diterima! Silahkan:
1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## ⚠️ Disclaimer

Project ini hanya untuk tujuan pembelajaran. Penggunaan web scraping harus sesuai dengan Terms of Service dari website yang di-scrape. Developer tidak bertanggung jawab atas penggunaan yang melanggar hukum atau TOS.

## 📧 Kontak & Support

Jika ada pertanyaan atau saran, silahkan buat issue di repository ini.

---

**Made with ❤️ for anime lovers**