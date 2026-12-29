/* ============================================================
   Aplikasi To-Do List - Logika JavaScript
   Muhammad Faisol Ilmi (4125037)

   Fitur wajib:
   1. Tambah tugas (input kosong ditolak)
   2. Tampilkan tugas dengan createElement + appendChild
   3. Tandai selesai dengan classList.toggle
   4. Hapus tugas dengan .remove()
   5. Input dikosongkan otomatis setelah menambah tugas
   Fitur tambahan: penghitung tugas tersisa & filter Semua/Aktif/Selesai
   ============================================================ */

// ---------- Ambil elemen dari HTML ----------
const formTugas = document.getElementById("form-tugas");
const inputTugas = document.getElementById("input-tugas");
const pesanError = document.getElementById("pesan-error");
const daftarTugas = document.getElementById("daftar-tugas");
const daftarKosong = document.getElementById("daftar-kosong");
const jumlahTersisa = document.getElementById("jumlah-tersisa");
const tombolFilter = document.querySelectorAll(".tombol-filter");

// Filter yang sedang aktif: "semua" | "aktif" | "selesai"
let filterAktif = "semua";

// ---------- Event utama ----------
// Submit form menangani tombol "Tambah" sekaligus tombol Enter di input
formTugas.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah halaman reload
  tambahTugas();
});

// Sembunyikan pesan error begitu pengguna mulai mengetik lagi
inputTugas.addEventListener("input", function () {
  sembunyikanPesanError();
});

// ---------- Fungsi tambah tugas ----------
function tambahTugas() {
  const teksTugas = inputTugas.value.trim();

  // Validasi: tolak input kosong / hanya spasi
  if (teksTugas === "") {
    tampilkanPesanError("Tugas tidak boleh kosong!");
    inputTugas.focus();
    return;
  }

  // 1) Buat elemen <li> sebagai wadah satu tugas
  const item = document.createElement("li");
  item.className = "tugas";

  // 2) Checkbox untuk menandai selesai
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "tugas__checkbox";
  checkbox.setAttribute("aria-label", "Tandai selesai: " + teksTugas);

  // 3) Teks tugas
  const teks = document.createElement("span");
  teks.className = "tugas__teks";
  teks.textContent = teksTugas; // textContent aman dari injeksi HTML

  // 4) Tombol hapus
  const tombolHapus = document.createElement("button");
  tombolHapus.type = "button";
  tombolHapus.className = "tugas__hapus";
  tombolHapus.textContent = "Hapus";
  tombolHapus.setAttribute("aria-label", "Hapus tugas: " + teksTugas);

  // Susun elemen lalu tempelkan ke daftar dengan appendChild
  item.appendChild(checkbox);
  item.appendChild(teks);
  item.appendChild(tombolHapus);
  daftarTugas.appendChild(item);

  // Klik checkbox -> toggle class "selesai"
  checkbox.addEventListener("change", function () {
    item.classList.toggle("selesai", checkbox.checked);
    terapkanFilter();
    perbaruiJumlah();
  });

  // Klik teks tugas -> toggle selesai juga (classList.toggle dipakai di sini)
  teks.addEventListener("click", function () {
    checkbox.checked = !checkbox.checked;
    item.classList.toggle("selesai", checkbox.checked);
    terapkanFilter();
    perbaruiJumlah();
  });

  // Klik tombol Hapus -> hilangkan item dari daftar dengan .remove()
  tombolHapus.addEventListener("click", function () {
    item.remove();
    terapkanFilter();
    perbaruiJumlah();
  });

  // 5) Kosongkan input dan fokus kembali untuk tugas berikutnya
  inputTugas.value = "";
  inputTugas.focus();
  sembunyikanPesanError();

  // Perbarui tampilan (filter & penghitung)
  terapkanFilter();
  perbaruiJumlah();
}

// ---------- Fungsi bantu pesan error ----------
function tampilkanPesanError(pesan) {
  pesanError.textContent = pesan;
  pesanError.hidden = false;
  inputTugas.classList.add("input-tugas--error");
}

function sembunyikanPesanError() {
  pesanError.hidden = true;
  inputTugas.classList.remove("input-tugas--error");
}

// ---------- Fungsi filter ----------
tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    filterAktif = tombol.dataset.filter;

    // Tandai tombol filter yang aktif
    tombolFilter.forEach(function (tombolLain) {
      const aktif = tombolLain === tombol;
      tombolLain.classList.toggle("aktif", aktif);
      tombolLain.setAttribute("aria-pressed", aktif ? "true" : "false");
    });

    terapkanFilter();
  });
});

function terapkanFilter() {
  const semuaItem = daftarTugas.querySelectorAll(".tugas");
  let jumlahTerlihat = 0;

  semuaItem.forEach(function (item) {
    const sudahSelesai = item.classList.contains("selesai");
    let tampil = true;

    if (filterAktif === "aktif") {
      tampil = !sudahSelesai;
    } else if (filterAktif === "selesai") {
      tampil = sudahSelesai;
    }

    item.hidden = !tampil;
    if (tampil) {
      jumlahTerlihat++;
    }
  });

  // Pesan ketika tidak ada tugas yang ditampilkan
  daftarKosong.hidden = jumlahTerlihat > 0;

  if (jumlahTerlihat === 0) {
    if (semuaItem.length === 0) {
      daftarKosong.textContent = "Belum ada tugas. Tambahkan tugas pertamamu!";
    } else if (filterAktif === "aktif") {
      daftarKosong.textContent = "Semua tugas sudah selesai. Kerja bagus!";
    } else if (filterAktif === "selesai") {
      daftarKosong.textContent = "Belum ada tugas yang selesai.";
    }
  }
}

// ---------- Fungsi penghitung tugas ----------
function perbaruiJumlah() {
  const semuaItem = daftarTugas.querySelectorAll(".tugas");
  const itemSelesai = daftarTugas.querySelectorAll(".tugas.selesai");
  const tersisa = semuaItem.length - itemSelesai.length;

  jumlahTersisa.textContent =
    tersisa + " tugas tersisa dari " + semuaItem.length + " tugas";
}

// ---------- Kondisi awal saat halaman dimuat ----------
terapkanFilter();
perbaruiJumlah();
inputTugas.focus();
