# Bimbel Cerdas Mandiri

Website pendaftaran bimbingan belajar. Proyek UAS Pemrograman Web 1, Program Studi Sistem Informasi, Universitas Pamulang Kampus Serang.

## Identitas
- **Nama:** [Azzahra Nurillabi Prie]
- **NIM:** [241091700321]
- **Nomor absen:** 08
- **Tema proyek:** Website Pendaftaran Bimbingan Belajar

## Deskripsi dan tujuan
Website ini membantu calon siswa melihat program belajar, mentor, dan jadwal, lalu mendaftar secara online. Data program diambil dari file JSON, sedangkan data pendaftar disimpan di browser (localStorage) sebagai simulasi.

## Fitur utama
- Halaman utama dengan navigasi dan HTML semantik
- Daftar program (dari JSON via AJAX) dengan filter jenjang SD, SMP, SMA
- Profil mentor: Zahra, Suganda, Andi, Reni
- Tabel jadwal kelas
- Formulir pendaftaran dengan validasi (nama, email, telepon, program)
- Jadwal terisi otomatis sesuai program
- Tabel data peserta dengan fitur hapus
- Data peserta tetap tersimpan lewat localStorage
- Tampilan responsif untuk komputer dan smartphone

## Teknologi
HTML5, CSS3, JavaScript, jQuery 3.7.1 (CDN), AJAX (`$.ajax`) dengan data JSON.

## Struktur folder
```
bimbel-website/
├── index.html
├── README.md
├── css/style.css
├── js/script.js
├── js/jquery-app.js
├── data/program.json
└── images/        (taruh screenshot di sini)
```

## Cara menjalankan
1. Unduh atau clone repository ini.
2. Buka folder di VS Code.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
   (AJAX tidak berjalan kalau file dibuka langsung dengan klik dua kali.)

## Tautan
- Website: [https://azzahra2010.github.io/website-bimbel/]
- Video tutorial: [https://drive.google.com/file/d/1KtI9kkbDL4RroLKlsQ2FKQyBO9s-qTjN/view?usp=sharing]

## Screenshot
![Tampilan komputer](images/desktop.png)
![Tampilan smartphone](images/mobile.png)
