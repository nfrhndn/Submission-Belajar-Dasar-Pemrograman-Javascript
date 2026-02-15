# 🚀 Submission Belajar Dasar Pemrograman JavaScript

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Dicoding](https://img.shields.io/badge/Dicoding-Submission-blue?style=for-the-badge)

Selamat datang di repositori **Submission Belajar Dasar Pemrograman JavaScript**! Repositori ini berisi kumpulan tugas dan latihan kode (submission) yang saya kerjakan sebagai bagian dari penyelesaian kelas "Belajar Dasar Pemrograman JavaScript" di [Dicoding Indonesia](https://www.dicoding.com/).

Tujuan dari proyek ini adalah untuk mengasah pemahaman dasar tentang JavaScript, mulai dari penulisan kode yang bersih hingga konsep yang lebih kompleks seperti OOP dan pengujian kode (Testing).

---

## 📋 Daftar Isi

- [Tentang Proyek](#-tentang-proyek)
- [Struktur Proyek](#-struktur-proyek)
- [Prasyarat](#-prasyarat)
- [Cara Menjalankan](#-cara-menjalankan)
- [Penulis](#-penulis)

---

## 🧐 Tentang Proyek

Repositori ini mencakup berbagai modul latihan yang dirancang untuk menguji pemahaman konsep-konsep inti JavaScript. Setiap folder mewakili satu topik atau _submission_ tertentu yang memiliki instruksi dan tujuannya masing-masing.

Proyek ini sangat cocok bagi pemula yang ingin melihat contoh implementasi kode JavaScript yang mengikuti standar industri dan best practices.

---

## 📂 Struktur Proyek

Berikut adalah penjelasan mengenai setiap folder/modul yang ada di dalam repositori ini:

### 1. `01-writing-comments`

Latihan dasar mengenai cara menulis komentar kode yang baik dan efektif. Komentar membantu developer lain (dan diri sendiri di masa depan) untuk memahami logika kode.

### 2. `02-code-style`

Fokus pada konsistensi gaya penulisan kode (_Code Style_). Ini mencakup penggunaan indentasi yang benar, aturan penamaan variabel, dan penggunaan titik koma (_semicolon_) untuk menjaga kode tetap rapi dan mudah dibaca.

### 3. `03-writing-test`

Pengenalan terhadap _Unit Testing_. Di sini, kita belajar menulis skenario pengujian sederhana menggunakan modul bawaan Node.js seperti `node:test` dan `node:assert` untuk memastikan fungsi berjalan sesuai harapan.

### 4. `optional-04-oop` 📦

_(Materi Pengayaan)_ Implementasi konsep **Object-Oriented Programming (OOP)**.

- **Kasus**: Sistem Manajemen Inventaris Barang.
- **Fitur**: Membuat class `Item` dan `Inventory` untuk mengelola data barang.

### 5. `optional-05-recursive` 🔄

_(Materi Pengayaan)_ Latihan menggunakan fungsi rekursif (_Recursive Function_).

- **Kasus**: Menghitung Faktorial dan Deret Fibonacci.
- Mengasah logika pemecahan masalah dengan memecah masalah besar menjadi sub-masalah yang lebih kecil.

### 6. `optional-06-full-coverage-testing` ✅

_(Materi Pengayaan)_ Tingkatan lanjut dari pengujian kode.

- Tujuannya adalah mencapai **100% Code Coverage**.
- Memastikan setiap baris dan cabang logika dalam kode telah diuji.

### 7. `optional-07-real-world-scenario` 🍽️

_(Materi Pengayaan)_ Penerapan JavaScript pada kasus dunia nyata.

- **Kasus**: Sistem Pengelolaan Pesanan Restoran.
- **Fitur**: Struktur data kompleks untuk menyimpan pesanan, status pesanan, dan perhitungan total harga.

---

## 🛠️ Prasyarat

Sebelum mencoba menjalankan kode di repositori ini, pastikan komputer Anda telah terinstal:

- **[Node.js](https://nodejs.org/)** (Disarankan versi LTS terbaru)

Untuk mengecek apakah Node.js sudah terinstal, jalankan perintah berikut di terminal:

```bash
node -v
```

---

## 🚀 Cara Menjalankan

Setiap folder memiliki instruksi khusus, namun secara umum Anda dapat menjalankannya dengan langkah berikut:

1.  **Clone repositori ini** ke komputer Anda:
    ```bash
    git clone https://github.com/username-anda/Submission-Belajar-Dasar-Pemrograman-Javascript.git
    ```
2.  **Masuk ke folder proyek**:
    ```bash
    cd Submission-Belajar-Dasar-Pemrograman-Javascript
    ```
3.  **Masuk ke folder latihan** yang ingin dijalankan, misalnya `01-writing-comments`:
    ```bash
    cd 01-writing-comments
    ```
4.  **Jalankan kode** menggunakan Node.js:

    ```bash
    node index.js
    ```

    _(Atau ikuti instruksi spesifik di dalam file `instruksi.md` pada setiap folder)_

5.  **Untuk Menjalankan Testing** (pada folder testing):
    ```bash
    npm test
    ```
    _Catatan: Pastikan Anda berada di direktori yang memiliki file `package.json` dan `script test`._

---

## 👤 Penulis

Dibuat dengan ❤️ oleh **[nfrhndn](https://github.com/nfrhndn)**.

Submission ini adalah bagian dari perjalanan belajar saya di **Dicoding Indonesia**. Semoga bermanfaat!
