# 🏃 Endless Runner - 10 Level Challenge

Game Endless Runner yang menantang dengan sistem 10 level yang meningkat tingkat kesulitannya!

## 🎮 Cara Bermain

### Desktop
- Tekan **SPASI** atau **↑** untuk melompat
- Hindari rintangan merah
- Capai skor tertinggi!

### Mobile
- **TAP** layar atau tombol JUMP untuk melompat
- Game sepenuhnya responsive dan touch-friendly

## 📊 Sistem Level

Game ini memiliki 10 level dengan tingkat kesulitan yang meningkat:

| Level | Nama | Kecepatan | Kesulitan |
|-------|------|-----------|-----------|
| 1 | Pemula | 5 | ⭐ |
| 2 | Pemula + | 6 | ⭐ |
| 3 | Mudah | 7 | ⭐⭐ |
| 4 | Mudah + | 8 | ⭐⭐ |
| 5 | Sedang | 9 | ⭐⭐⭐ |
| 6 | Sedang + | 10 | ⭐⭐⭐ |
| 7 | Sulit | 11 | ⭐⭐⭐⭐ |
| 8 | Sulit + | 12 | ⭐⭐⭐⭐ |
| 9 | Sangat Sulit | 13 | ⭐⭐⭐⭐⭐ |
| 10 | Master | 14 | ⭐⭐⭐⭐⭐ |

### Mekanisme Level Up
- Setiap 500 meter jarak yang ditempuh, level akan naik
- Kecepatan game akan meningkat
- Frekuensi munculnya rintangan bertambah
- Menyelesaikan semua 10 level akan menampilkan layar kemenangan!

## ✨ Fitur

### 🎯 Gameplay
- **Auto-run**: Karakter berlari otomatis
- **Jump Mechanics**: Sistem lompat yang smooth dengan gravitasi realistis
- **Collision Detection**: Deteksi tabrakan yang akurat
- **10 Level System**: Tingkat kesulitan bertahap yang menantang
- **Particle Effects**: Efek visual yang menarik saat melompat dan naik level

### 📱 Mobile-Friendly
- **Touch Controls**: Kontrol sentuh yang responsif
- **Responsive Design**: Tampilan optimal di berbagai ukuran layar
- **Landscape Support**: Dukungan mode landscape untuk mobile
- **On-screen Button**: Tombol jump khusus untuk perangkat sentuh

### 💾 Sistem Skor
- **Real-time Scoring**: Skor bertambah setiap melewati rintangan
- **Distance Tracker**: Pelacakan jarak dalam meter
- **High Score**: Skor tertinggi disimpan dengan localStorage
- **Level Progress Bar**: Bar progres untuk level berikutnya

### 🎨 Visual
- **Canvas API**: Animasi smooth menggunakan Canvas API
- **Dynamic Background**: Latar belakang langit dengan awan bergerak
- **Ground Animation**: Pola tanah yang bergerak
- **Color-coded Obstacles**: Rintangan dengan variasi warna
- **Particle System**: Sistem partikel untuk efek visual

## 🛠️ Teknologi

- **HTML5 Canvas**: Untuk rendering game
- **JavaScript ES6+**: Game logic dan mekanika
- **CSS3**: Styling dan animasi UI
- **LocalStorage API**: Penyimpanan high score
- **Touch Events**: Dukungan perangkat sentuh
- **Responsive Design**: Media queries untuk berbagai ukuran layar

## 📁 Struktur File

```
game-endless-runner/
├── index.html      # Struktur HTML game
├── style.css       # Styling dan animasi
├── game.js         # Game engine dan logic
└── README.md       # Dokumentasi
```

## 🚀 Cara Menjalankan

1. Buka `index.html` di browser modern
2. Klik tombol "Mulai Game"
3. Gunakan SPASI atau TAP untuk melompat
4. Hindari rintangan dan capai level 10!

## 🎯 Tips Bermain

1. **Timing adalah Kunci**: Pelajari kapan waktu yang tepat untuk melompat
2. **Fokus pada Jarak**: Perhatikan jarak rintangan untuk timing yang lebih baik
3. **Sabar di Level Awal**: Gunakan level awal untuk berlatih
4. **Antisipasi**: Lihat rintangan yang akan datang dan siapkan lompatan
5. **Konsisten**: Pertahankan ritme lompatan yang konsisten

## 🏆 Tantangan

- **Beginner**: Capai level 3
- **Intermediate**: Capai level 5
- **Advanced**: Capai level 7
- **Expert**: Capai level 9
- **Master**: Selesaikan semua 10 level!

## 📝 Game Configuration

Game dapat dikonfigurasi melalui object `CONFIG` di `game.js`:

```javascript
const CONFIG = {
    GRAVITY: 0.8,              // Kekuatan gravitasi
    JUMP_POWER: -15,           // Kekuatan lompatan
    GROUND_HEIGHT: 80,         // Tinggi tanah
    PLAYER_SIZE: 40,           // Ukuran karakter
    OBSTACLE_WIDTH: 30,        // Lebar rintangan
    DISTANCE_FOR_LEVEL_UP: 500 // Jarak untuk naik level
};
```

## 🎮 Browser Support

Game ini kompatibel dengan browser modern yang mendukung:
- HTML5 Canvas
- ES6 JavaScript
- CSS3 Animations
- LocalStorage
- Touch Events

**Recommended Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 480px - 768px
- **Mobile**: < 480px
- **Landscape Mode**: Optimized for height < 500px

## 🎨 Color Scheme

- **Primary**: Purple Gradient (#667eea → #764ba2)
- **Sky**: Blue Gradient (#87CEEB → #E0F6FF)
- **Player**: Red (#FF6B6B)
- **Obstacles**: Red variations
- **Ground**: Brown (#8B4513) with Green grass (#228B22)

## 🔄 Future Enhancements

Ide untuk pengembangan selanjutnya:
- Power-ups (shield, slow-motion, double jump)
- Multiple character skins
- Sound effects dan background music
- Leaderboard online
- Achievement system
- Different obstacle types
- Background themes untuk setiap level

## 📄 License

Free to use for educational purposes.

## 👨‍💻 Author

Created with ❤️ using Claude Code

---

**Selamat bermain dan semoga berhasil mencapai level 10!** 🏆
