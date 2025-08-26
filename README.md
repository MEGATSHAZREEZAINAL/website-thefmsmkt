# THE FAMOUS MARKET (THEFMSMKT) - Digital Platform

## 1. Gambaran Keseluruhan Projek

Ini adalah pangkalan kod untuk platform digital rasmi **THE FAMOUS MARKET (THEFMSMKT)**, yang menempatkan jenama utama kami, **CORNMAN (CRNMN)**. Projek ini bukan sekadar laman web; ia adalah ekosistem digital yang direka untuk menggabungkan tenaga budaya *streetwear* dengan kemahiran kraf pencuci mulut urban.

Matlamat kami adalah untuk membina sebuah jenama F&B berpacukan teknologi yang mendefinisikan semula pengalaman snek di Malaysia.

Dokumen strategik teras yang memandu pembangunan AI untuk projek ini boleh didapati di [`CONTEXT_ENGINEERING.md`](./CONTEXT_ENGINEERING.md).

## 2. Status Semasa & Peta Jalan

Untuk melihat senarai tugasan semasa, perancangan masa depan, dan kemajuan pembangunan, sila rujuk Peta Jalan Projek kami di [`PROJECT_ROADMAP.md`](./PROJECT_ROADMAP.md).

## 3. Timbunan Teknologi (Tech Stack)

- **Frontend Framework:** React (dengan TypeScript)
- **Penggayaan (Styling):** Tailwind CSS
- **Animasi & Interaktiviti:** Framer Motion
- **Grafik 3D:** Three.js
- **Kecerdasan Buatan (AI):**
  - **Penjanaan Teks & Sembang:** Google Gemini (`gemini-2.5-flash`)
  - **Penjanaan Imej:** Google Imagen (`imagen-3.0-generate-002`)
- **Ikon:** Lucide React

## 4. Struktur Fail Utama

```
/
├── public/
│   └── ... (Aset statik)
├── index.html        # Fail HTML utama
├── index.tsx         # Titik permulaan aplikasi React
├── App.tsx           # Komponen aplikasi utama (Laman Web Jenama)
├── MarketingSuite.tsx # Komponen untuk Alat Pemasaran AI
├── services/
│   └── geminiService.ts # Logik untuk berinteraksi dengan Gemini API
├── components/
│   ├── Header.tsx    # Komponen Header untuk Marketing Suite
│   └── ...           # Komponen UI lain yang boleh diguna semula
├── types.ts          # Definisi jenis TypeScript
├── README.md         # Anda sedang membacanya
├── CONTEXT_ENGINEERING.md # Perlembagaan & DNA untuk Rakan Kongsi AI
└── PROJECT_ROADMAP.md   # Senarai tugasan & perancangan strategik
```

## 5. Cara Menjalankan Projek (Untuk Rujukan)

Projek ini direka untuk berjalan dalam persekitaran pembangunan web moden.

1.  **Pasang Kebergantungan:** `npm install`
2.  **Sediakan Pembolehubah Persekitaran:** Cipta fail `.env` dan tambahkan `API_KEY=KUNCI_API_GEMINI_ANDA`.
3.  **Jalankan Pelayan Pembangunan:** `npm run dev`
4.  Buka `http://localhost:5173` (atau port yang ditetapkan) dalam pelayar anda.
