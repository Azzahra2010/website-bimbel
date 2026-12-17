// ===== jQuery + AJAX =====
$(document).ready(function () {

  let dataProgram = []; // hasil AJAX disimpan di sini

  function tampilkanProgram(data) {
    $("#daftarProgram").empty();
    $("#tabelJadwal").empty();
    $("#programPilihan").html('<option value="">-- Pilih program --</option>');

    $.each(data, function (i, item) {
      // .append(): tambah kartu program
      $("#daftarProgram").append(
        '<article class="kartu kartu-program" data-jenjang="' + item.jenjang + '">' +
          '<span class="label">' + item.jenjang + '</span>' +
          '<h3>' + item.nama + '</h3>' +
          '<p>Mentor: <strong>' + item.mentor + '</strong></p>' +
          '<p>' + item.jadwal + '</p>' +
          '<p class="harga">Rp ' + item.harga.toLocaleString("id-ID") + ' / bulan</p>' +
          '<button type="button" class="btn btn-utama btn-kecil btn-pilih" data-nama="' + item.nama + '">Pilih program ini</button>' +
        '</article>'
      );
      // Baris tabel jadwal
      $("#tabelJadwal").append(
        "<tr><td>" + item.jadwal + "</td><td>" + item.nama + "</td><td>" + item.mentor + "</td></tr>"
      );
      // Pilihan di formulir
      $("#programPilihan").append('<option value="' + item.nama + '">' + item.nama + "</option>");
    });
  }

  // AJAX: ambil data program dari file JSON tanpa reload halaman
  function muatProgram() {
    $("#statusData").removeClass("sukses gagal").text("Memuat data program...");
    $.ajax({
      url: "data/program.json",
      method: "GET",
      dataType: "json",
      success: function (data) {
        dataProgram = data;
        tampilkanProgram(data);
        $("#statusData").addClass("sukses").text("Data program berhasil dimuat (" + data.length + " program).");
      },
      error: function () {
        $("#statusData").addClass("gagal").text("Gagal memuat data program. Buka website lewat Live Server atau GitHub Pages, bukan klik dua kali file HTML.");
      }
    });
  }

  muatProgram();
  $("#btnMuat").click(muatProgram);

  // Filter program berdasarkan jenjang (efek hide/fadeIn)
  $(".btn-filter[data-filter]").click(function () {
    const filter = $(this).data("filter");
    $(".btn-filter[data-filter]").removeClass("aktif");
    $(this).addClass("aktif");
    if (filter === "Semua") {
      $(".kartu-program").fadeIn();
    } else {
      $(".kartu-program").hide();
      $('.kartu-program[data-jenjang="' + filter + '"]').fadeIn();
    }
  });

  // .on() untuk elemen dinamis: tombol "Pilih program ini"
  $(document).on("click", ".btn-pilih", function () {
    $("#programPilihan").val($(this).data("nama")).trigger("change");
    $("html, body").animate({ scrollTop: $("#daftar").offset().top - 70 }, 500);
  });

  // Jadwal terisi otomatis memakai .val()
  $("#programPilihan").on("change", function () {
    const nama = $(this).val();
    let jadwal = "";
    for (let i = 0; i < dataProgram.length; i++) {
      if (dataProgram[i].nama === nama) {
        jadwal = dataProgram[i].jadwal;
        break;
      }
    }
    $("#jadwal").val(jadwal);
  });

  // Hapus peserta: .on() untuk tombol dinamis, efek fadeOut, lalu .remove()
  $(document).on("click", ".btn-hapus", function () {
    const index = $(this).data("index");
    $(this).closest("tr").fadeOut(300, function () {
      $(this).remove();
      hapusPeserta(index); // fungsi dari script.js
    });
  });

  // Tampilkan atau sembunyikan mentor (slideToggle)
  $("#btnMentor").click(function () {
    $("#daftarMentor").slideToggle(300, function () {
      $("#btnMentor").text($(this).is(":visible") ? "Sembunyikan mentor" : "Tampilkan mentor");
    });
  });

  // Efek sorot kartu: mouseenter dan mouseleave
  $(document).on("mouseenter", ".kartu", function () { $(this).addClass("sorot"); });
  $(document).on("mouseleave", ".kartu", function () { $(this).removeClass("sorot"); });

  // Hitung karakter catatan: keyup, .val(), .text()
  $("#catatan").keyup(function () {
    $("#hitungKarakter").text($(this).val().length + " karakter");
  });

  // Efek fokus pada kolom formulir: focus dan blur
  $("#formDaftar input, #formDaftar select, #formDaftar textarea")
    .focus(function () { $(this).addClass("fokus"); })
    .blur(function () { $(this).removeClass("fokus"); });

  // Menu mobile
  $("#btnMenu").click(function () { $("#menuNav").toggleClass("buka"); });
  $("#menuNav a").click(function () { $("#menuNav").removeClass("buka"); });
});
