const products = [
  {
    id: 1,
    name: "Baju atasan wanita korean style",
    price: 150000,
    img: "gambar.jpeg",
  },
  {
    id: 2,
    name: "Rok korean style",
    price: 100000,
    img: "gambar 2.jpeg",
  },
  {
    id: 3,
    name: "flatshoes",
    price: 80000,
    img: "gambar 3.jpeg",
  },
];

const cart = [];
const productsList = document.getElementById("productList");
const cartItems = document.getElementById("cartItem");
const totalHarga = document.getElementById("totalHarga");
const cartCount = document.getElementById("cartCount");

products.forEach((p) => {
  productsList.innerHTML += `
     <div class="col-md-4 mb-4">
       <div class="card shadow-sm">
        <img src="${p.img}" class="card-img-top" alt="${p.name}">
        <div class="card-body">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text text-primary fw-bold">Rp${p.price.toLocaleString()}</p>
          <button class="btn btn-primary w-100" onclick="addToCart(${
            p.id
          })">Tambah ke Keranjang</button>
          </div>
        </div>
     </div>`;
});

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    cartItems.innerHTML += `
          <div class="d-flex justify-content-between align-items-center border-bottom py-2">
            <div>
              <strong>${item.name}</strong><br>
              <small>Rp${item.price.toLocaleString()} x ${item.qty}</small>
            </div>
            <div>
              <button class="btn btn-sm btn-danger" oncklick="removeItem(${i})">Hapus</button>
            </div>
          </div>`;
  });
  totalHarga.textContent = "Total: Rp" + total.toLocaleString();
  cartCount.textContent = cart.length;
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="text-muted">Keranjang masih kosong.</p>';
    totalHarga.textContent = "Total: Rp0";
  }
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return alert("Keranjang kosong!");
  alert("Checkout berhasil! Terima kasih telah belanja di Sofia Shop ❤️");
  cart.length = 0;
  updateCart();
  const modal = bootstrap.Modal.getInstance(
    document.getElementById("cartModal")
  );
  modal.hide();
});

document.getElementById("cartBtn").addEventListener("click", () => {
  const modal = new bootstrap.Modal(document.getElementById("cartModal"));
  modal.show();
});
