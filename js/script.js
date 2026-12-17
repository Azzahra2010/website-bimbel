// ===== JavaScript biasa: array, fungsi, validasi, DOM, event =====

// Array penampung data peserta (dibaca dari localStorage jika ada)
let daftarPeserta = JSON.parse(localStorage.getItem("peserta")) || [];

const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POLA_TELEPON = /^08[0-9]{8,11}$/; // diawali 08, total 10-13 digit

function simpan() {
  localStorage.setItem("peserta", JSON.stringify(daftarPeserta));
}

// Menampilkan pesan error di bawah kolom; mengembalikan true jika tidak ada error
function periksa(idError, pesan) {
  document.getElementById(idError).textContent = pesan;
  return pesan === "";
}

// Perulangan dengan break: cek apakah email sudah pernah terdaftar
function emailSudahAda(email) {
  let ada = false;
  for (let i = 0; i < daftarPeserta.length; i++) {
    if (daftarPeserta[i].email.toLowerCase() === email.toLowerCase()) {
      ada = true;
      break;
    }
  }
  return ada;
}

function validasiForm(d) {
  let valid = true;
  let pesan;

  // Nama
  if (d.nama.trim() === "") pesan = "Nama lengkap wajib diisi.";
  else if (d.nama.trim().length < 3) pesan = "Nama minimal 3 huruf.";
  else pesan = "";
  valid = periksa("errNama", pesan) && valid;

  // Email
  if (d.email.trim() === "") pesan = "Email wajib diisi.";
  else if (!POLA_EMAIL.test(d.email.trim())) pesan = "Format email salah. Contoh: nama@email.com";
  else if (emailSudahAda(d.email.trim())) pesan = "Email ini sudah terdaftar. Gunakan email lain.";
  else pesan = "";
  valid = periksa("errEmail", pesan) && valid;

  // Telepon
  if (d.telepon.trim() === "") pesan = "Nomor telepon wajib diisi.";
  else if (!POLA_TELEPON.test(d.telepon.trim())) pesan = "Nomor harus diawali 08 dan berisi 10-13 digit angka.";
  else pesan = "";
  valid = periksa("errTelepon", pesan) && valid;

  // Program
  pesan = d.program === "" ? "Pilih salah satu program." : "";
  valid = periksa("errProgram", pesan) && valid;

  return valid;
}

// Pesan sukses atau gagal di bawah formulir (hilang otomatis setelah 5 detik)
let timerPesan;
function tampilPesan(teks, tipe) {
  const kotak = document.getElementById("pesan");
  kotak.textContent = teks;
  kotak.className = "pesan " + tipe;
  kotak.style.display = "block";
  clearTimeout(timerPesan);
  timerPesan = setTimeout(function () {
    kotak.style.display = "none";
  }, 5000);
}

// Menampilkan seluruh data peserta ke tabel (DOM: buat elemen baru)
function tampilkanPeserta() {
  const tbody = document.getElementById("tabelPeserta");
  tbody.innerHTML = "";

  if (daftarPeserta.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 7;
    td.className = "kosong";
    td.textContent = "Belum ada peserta. Isi formulir di atas untuk mendaftar.";
    tr.appendChild(td);
    tbody.appendChild(tr);
  }

  for (let i = 0; i < daftarPeserta.length; i++) {
    const p = daftarPeserta[i];
    const tr = document.createElement("tr");
    const kolom = [i + 1, p.nama, p.email, p.telepon, p.program, p.jadwal];
    kolom.forEach(function (isi) {
      const td = document.createElement("td");
      td.textContent = isi;
      tr.appendChild(td);
    });

    const tdAksi = document.createElement("td");
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "btn-hapus";
    tombol.textContent = "Hapus";
    tombol.setAttribute("data-index", i);
    tdAksi.appendChild(tombol);
    tr.appendChild(tdAksi);
    tbody.appendChild(tr);
  }

  document.getElementById("jumlahPeserta").textContent = daftarPeserta.length;
}

function hapusPeserta(index) {
  daftarPeserta.splice(index, 1);
  simpan();
  tampilkanPeserta();
  tampilPesan("Data peserta berhasil dihapus.", "sukses");
}

// Event submit formulir
document.getElementById("formDaftar").addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    nama: document.getElementById("nama").value,
    email: document.getElementById("email").value,
    telepon: document.getElementById("telepon").value,
    program: document.getElementById("programPilihan").value,
    jadwal: document.getElementById("jadwal").value,
    catatan: document.getElementById("catatan").value
  };

  if (!validasiForm(data)) {
    tampilPesan("Pendaftaran belum berhasil. Periksa kolom yang ada pesan merahnya.", "gagal");
    return;
  }

  data.nama = data.nama.trim();
  daftarPeserta.push(data);
  simpan();
  tampilkanPeserta();
  this.reset();
  document.getElementById("hitungKarakter").textContent = "0 karakter";
  tampilPesan("Pendaftaran berhasil! Terima kasih, " + data.nama + ".", "sukses");
});

// Event input: pesan error hilang saat pengguna mulai memperbaiki isian
["nama", "email", "telepon"].forEach(function (id) {
  const kolom = document.getElementById(id);
  kolom.addEventListener("input", function () {
    const idError = "err" + id.charAt(0).toUpperCase() + id.slice(1);
    document.getElementById(idError).textContent = "";
  });
});
document.getElementById("programPilihan").addEventListener("change", function () {
  document.getElementById("errProgram").textContent = "";
});

document.getElementById("tahun").textContent = new Date().getFullYear();
tampilkanPeserta();
