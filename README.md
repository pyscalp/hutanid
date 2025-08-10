# Perhutanan Indonesia - Website Profesional

Website profesional untuk Perhutanan Indonesia yang dibuat dengan teknologi modern Vite dan Tailwind CSS.

## 🌲 Fitur Utama

- **Desain Modern & Responsif**: Tampilan yang menarik dan dapat diakses di semua perangkat (desktop, tablet, mobile)
- **Teknologi Terdepan**: Dibangun dengan Vite dan Tailwind CSS untuk performa optimal
- **Konten Berkualitas**: Informasi lengkap tentang konservasi hutan, reboisasi, dan penelitian
- **Interaktif**: Animasi smooth scrolling, form kontak, dan newsletter subscription
- **SEO Optimized**: Meta tags dan struktur HTML yang SEO-friendly

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js (versi 16 atau lebih baru)
- npm atau yarn

### Langkah-langkah

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Menjalankan Development Server**
   ```bash
   npm run dev
   ```
   Website akan berjalan di `http://localhost:5173`

3. **Build untuk Production**
   ```bash
   npm run build
   ```
   File hasil build akan tersimpan di folder `dist/`

4. **Preview Build Production**
   ```bash
   npm run preview
   ```

## 📁 Struktur Proyek

```
build_proyek_X29/
├── public/
│   ├── images/
│   │   ├── hero-forest.svg
│   │   ├── konservasi.svg
│   │   ├── reboisasi.svg
│   │   └── penelitian.svg
│   └── favicon.svg
├── src/
│   ├── style.css
│   └── main.js
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Teknologi yang Digunakan

- **Vite**: Build tool modern untuk development yang cepat
- **Tailwind CSS**: Framework CSS utility-first untuk styling
- **Vanilla JavaScript**: Untuk interaktivitas dan animasi
- **SVG Graphics**: Gambar vektor berkualitas tinggi dan responsif

## 🌐 Deploy ke Netlify

Website ini sudah siap untuk di-deploy ke Netlify tanpa konfigurasi tambahan:

1. Push kode ke repository Git
2. Connect repository ke Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

## 📱 Fitur Responsif

- **Mobile First**: Desain yang mengutamakan pengalaman mobile
- **Breakpoints**: Optimized untuk semua ukuran layar
- **Touch Friendly**: Navigasi yang mudah digunakan di perangkat sentuh

## 🎯 Sections Website

1. **Hero Section**: Tampilan utama dengan pesan kuat tentang konservasi hutan
2. **About Section**: Informasi tentang visi, misi, dan statistik organisasi
3. **Services Section**: Layanan utama (Konservasi, Reboisasi, Penelitian)
4. **Contact Section**: Form kontak dan informasi lengkap
5. **Footer**: Links navigasi, social media, dan newsletter

## 🔧 Kustomisasi

### Warna
Warna utama dapat diubah di `tailwind.config.js` pada bagian `colors.forest`.

### Konten
Semua konten dapat diubah langsung di file `index.html`.

### Gambar
Gambar SVG dapat dimodifikasi di folder `public/images/`.

## 📞 Support

Untuk pertanyaan atau dukungan teknis, silakan hubungi tim development.

---

**© 2025 Perhutanan Indonesia. Seluruh hak cipta dilindungi.**
