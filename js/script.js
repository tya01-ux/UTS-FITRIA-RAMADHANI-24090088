// LOGIN ACTION
document.getElementById("loginBtn")?.addEventListener("click", function (e) {
  e.preventDefault();

  const username = document.querySelector("input[type='email']").value;
  const password = document.querySelector("input[type='password']").value;

  const validUsername = "thyvtyx01@gmail.com";
  const validPassword = "24090088";

  if (username === validUsername && password === validPassword) {
    alert("Login berhasil!");
    sessionStorage.setItem("login", "true");
    window.location.href = "dashboard.html";
  } else {
    alert("Email atau password salah!");
  }
});

// ================================
//  DEFAULT PRODUCT DATA
// ================================
const DEFAULT_PRODUCTS = [
  { id: 1, name: "Truffle Cream Pasta", price: 45000, stock: 25 },
  { id: 2, name: "Honey Butter Chicken Bowl", price: 42000, stock: 30 },
  { id: 3, name: "Matcha Soufflé Pancake", price: 38000, stock: 20 }
];

// Pastikan localStorage selalu punya data
function ensureProducts() {
  let data = JSON.parse(localStorage.getItem("products"));

  if (!data) {
    localStorage.setItem("products", JSON.stringify(DEFAULT_PRODUCTS));
    return;
  }

  if (Array.isArray(data) && data.length === 0) {
    localStorage.setItem("products", JSON.stringify(DEFAULT_PRODUCTS));
  }
}

// Cek login
function isLoggedIn() {
  return sessionStorage.getItem("login") === "true";
}

function protectPage() {
  const page = location.pathname.split("/").pop();
  if ((page === "dashboard.html" || page === "product.html") && !isLoggedIn()) {
    alert("Anda harus login terlebih dahulu!");
    location.href = "index.html";
  }
}

// ================================
// DASHBOARD — TOTAL PRODUK
// ================================
function dashboardInit() {
  const totalProducts = document.getElementById("totalProducts");
  if (!totalProducts) return;

  ensureProducts();
  const products = JSON.parse(localStorage.getItem("products"));
  totalProducts.textContent = products.length;
}

// ================================
// PRODUCT — TAMPILKAN TABEL
// ================================
function renderProducts() {
  const table = document.querySelector("#productsTable tbody");
  if (!table) return;

  ensureProducts();
  const products = JSON.parse(localStorage.getItem("products"));

  table.innerHTML = "";
  products.forEach((p, i) => {
    table.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${p.name}</td>
        <td>Rp ${p.price.toLocaleString()}</td>
        <td>${p.stock}</td>
        <td>
          <button onclick="editProduct(${p.id})"><i class="fa-solid fa-pen"></i></button>
          <button onclick="deleteProduct(${p.id})"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
    `;
  });
}

// ================================
// HAPUS PRODUK + Auto Restore
// ================================
function deleteProduct(id) {
  let products = JSON.parse(localStorage.getItem("products"));
  products = products.filter(p => p.id !== id);

  localStorage.setItem("products", JSON.stringify(products));

  if (products.length === 0) {
    alert("Semua produk terhapus! Mengembalikan daftar awal...");
    localStorage.setItem("products", JSON.stringify(DEFAULT_PRODUCTS));
  }

  alert("Produk berhasil dihapus!");
  renderProducts();
}

// ================================
// TAMBAH PRODUK
// ================================
function addProduct(name, price, stock) {
  let products = JSON.parse(localStorage.getItem("products"));

  const newProduct = {
    id: Date.now(),
    name,
    price: Number(price),
    stock: Number(stock)
  };

  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));

  alert("Produk berhasil ditambahkan!");
  renderProducts();
}

// ================================
// EDIT PRODUK
// ================================
function editProduct(id) {
  let products = JSON.parse(localStorage.getItem("products"));
  const p = products.find(prod => prod.id === id);

  const newName = prompt("Nama baru:", p.name);
  const newPrice = prompt("Harga baru:", p.price);
  const newStock = prompt("Stok baru:", p.stock);

  if (newName && newPrice && newStock) {
    p.name = newName;
    p.price = Number(newPrice);
    p.stock = Number(newStock);

    localStorage.setItem("products", JSON.stringify(products));
    alert("Produk berhasil diubah!");
    renderProducts();
  }
}

// ================================
// FORM TAMBAH PRODUK (di product.html)
// ================================
function addProductInit() {
  const addBtn = document.getElementById("addProductBtn");
  if (!addBtn) return;

  addBtn.addEventListener("click", () => {
    const name = document.getElementById("newName").value;
    const price = document.getElementById("newPrice").value;
    const stock = document.getElementById("newStock").value;

    if (!name || !price || !stock) {
      alert("Semua field harus diisi!");
      return;
    }

    addProduct(name, price, stock);

    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newStock").value = "";
  });
}

// ================================
// LOGOUT
// ================================
function logoutInit() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", () => {
    sessionStorage.clear();
    alert("Logout berhasil!");
    location.href = "index.html";
  });
}

// ================================
// PINDAH KE HALAMAN PRODUK
// ================================
function viewProductsInit() {
  const viewBtn = document.getElementById("viewProductsBtn");
  if (viewBtn) {
    viewBtn.addEventListener("click", () => {
      window.location.href = "product.html";
    });
  }
}

// ================================
// DOM READY
// ================================
document.addEventListener("DOMContentLoaded", () => {
  protectPage();
  dashboardInit();
  renderProducts();
  addProductInit();
  viewProductsInit();
  logoutInit();
});

function addProductInit() {
  const addBtn = document.getElementById("addProductBtn");
  if (!addBtn) return;

  addBtn.addEventListener("click", () => {
    const name = document.getElementById("newName").value;
    const price = document.getElementById("newPrice").value;
    const stock = document.getElementById("newStock").value;

    if (!name || !price || !stock) {
      alert("Semua field harus diisi!");
      return;
    }

    addProduct(name, price, stock);

    // kosongkan input
    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newStock").value = "";

    // sembunyikan form setelah tambah produk
    document.getElementById("addProductCard").style.display = "none";
  });
}

function toggleAddProductForm() {
  const form = document.getElementById("addProductCard");

  if (form.style.display === "block") {
    form.style.display = "none";
  } else {
    form.style.display = "block";
  }
}

document.getElementById("showAddForm")?.addEventListener("click", toggleAddProductForm);

// ================================
// POPUP TAMBAH PRODUCT
// ================================

// BUKA POPUP
document.getElementById("openAddForm")?.addEventListener("click", () => {
  document.getElementById("addForm").style.display = "flex";
});

// TUTUP POPUP
document.getElementById("closeForm")?.addEventListener("click", () => {
  document.getElementById("addForm").style.display = "none";
});

// ================================
// SIMPAN PRODUK BARU (DARI POPUP)
// ================================
document.getElementById("saveProduct")?.addEventListener("click", () => {
  
  const name = document.getElementById("newName").value.trim();
  const price = document.getElementById("newPrice").value.trim();
  const stock = document.getElementById("newStock").value.trim();

  if (name === "" || price === "" || stock === "") {
    alert("Semua field harus diisi!");
    return;
  }

  // Ambil data lama
  let products = JSON.parse(localStorage.getItem("products")) || [];

  const newProduct = {
    id: Date.now(),
    name,
    price: Number(price),
    stock: Number(stock)
  };

  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));

  alert("Produk berhasil ditambahkan!");

  // Reset input
  document.getElementById("newName").value = "";
  document.getElementById("newPrice").value = "";
  document.getElementById("newStock").value = "";

  // Tutup popup
  document.getElementById("addForm").style.display = "none";

  // Refresh tabel
  renderProducts();
});
