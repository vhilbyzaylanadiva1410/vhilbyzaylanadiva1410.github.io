/* ========== 1. EFEK MENGETIK ========== */
const kataKata = ["web developer pemula", "menyukai hal yang sulit dipecahkan", "pecinta desain"];
const elemenTeks = document.getElementById("typed");

let indexKata = 0;   // kata ke berapa yang sedang diketik
let indexHuruf = 0;  // huruf ke berapa
let sedangMenghapus = false;

function ketik() {
  const kataSekarang = kataKata[indexKata];

  if (!sedangMenghapus) {
    // menambah satu huruf
    indexHuruf++;
    elemenTeks.textContent = kataSekarang.substring(0, indexHuruf);

    if (indexHuruf === kataSekarang.length) {
      sedangMenghapus = true;
      setTimeout(ketik, 1500); // jeda sebelum menghapus
      return;
    }
  } else {
    // menghapus satu huruf
    indexHuruf--;
    elemenTeks.textContent = kataSekarang.substring(0, indexHuruf);

    if (indexHuruf === 0) {
      sedangMenghapus = false;
      indexKata = (indexKata + 1) % kataKata.length; // pindah ke kata berikutnya
    }
  }

  setTimeout(ketik, sedangMenghapus ? 50 : 100);
}
ketik();

/* ========== 2. MODE GELAP / TERANG ========== */
const tombolTema = document.getElementById("themeToggle");

// Cek apakah sebelumnya pengunjung memilih mode gelap
if (localStorage.getItem("tema") === "dark") {
  document.body.classList.add("dark");
  tombolTema.textContent = "☀️";
}

tombolTema.addEventListener("click", function () {
  document.body.classList.toggle("dark"); // tambah/hapus class "dark"
  const gelap = document.body.classList.contains("dark");

  tombolTema.textContent = gelap ? "☀️" : "🌙";
  localStorage.setItem("tema", gelap ? "dark" : "light"); // simpan pilihan
});

/* ========== 3. MENU HP ========== */
const tombolMenu = document.getElementById("menuToggle");
const daftarMenu = document.getElementById("navLinks");

tombolMenu.addEventListener("click", function () {
  daftarMenu.classList.toggle("open");
});

// Tutup menu setelah salah satu link diklik
daftarMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    daftarMenu.classList.remove("open");
  });
});

/* ========== 4. ANIMASI SKILL BAR ========== */
const semuaBar = document.querySelectorAll(".bar-fill");

// IntersectionObserver: mendeteksi kapan elemen terlihat di layar
const pengamat = new IntersectionObserver(function (daftar) {
  daftar.forEach(function (item) {
    if (item.isIntersecting) {
      const level = item.target.dataset.level; // ambil angka dari data-level
      item.target.style.width = level + "%";
    }
  });
}, { threshold: 0.5 });

semuaBar.forEach(function (bar) {
  pengamat.observe(bar);
});

/* ========== 5. FORM KONTAK ========== */
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // cegah halaman refresh

  const nama = document.getElementById("nama").value;
  status.textContent = "Terima kasih, " + nama + "! Pesanmu sudah diterima.";
  form.reset(); // kosongkan form
});
