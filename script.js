// 1. Ubah teks elemen dengan ID 'header-utama'
document.getElementById("header-utama").textContent = "Seleksi ID Berhasil";

// 2. Iterasi elemen dengan class 'produk-item'
let produkItems = document.getElementsByClassName("produk-item");
Array.from(produkItems).forEach(item => {
  item.classList.add("tebal"); // tambah class 'tebal'
  item.textContent = "[UPDATED] " + item.textContent; // tambahkan prefix
});

// 3. Pilih elemen pertama dengan atribut data-status="pending"
let pendingElement = document.querySelector('[data-status="pending"]');
pendingElement.style.backgroundColor = "yellow";

// 4. Ubah semua isi <li> dalam <ul>
let listItems = document.querySelectorAll("ul li");
listItems.forEach(li => {
  li.innerHTML = "<span>Konten Baru dari JS</span>";
});
