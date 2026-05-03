// -------------------- PRODUCTS --------------------
const products = [
    { id: 1, name: "Airbuds", price: 1499, image: "images/airburds.jpg", desc: "Wireless earbuds with clear sound and deep bass." },
    { id: 2, name: "Water Bottle", price: 499, image: "images/bottle.jpg", desc: "Stylish reusable water bottle for daily use." },
    { id: 3, name: "Camera", price: 45999, image: "images/camera.jpg", desc: "High resolution DSLR camera for photography lovers." },
    { id: 4, name: "Chair", price: 3999, image: "images/chair.jpg", desc: "Comfortable wooden chair for work and study." },
    { id: 5, name: "Goggles", price: 899, image: "images/goggles.jpg", desc: "Trendy sunglasses with UV protection." },
    { id: 6, name: "Headphones", price: 1999, image: "images/headphones.jpg", desc: "Noise-cancelling headphones with deep bass." },
    { id: 7, name: "iPhone 16", price: 79999, image: "images/iphone16.jpg", desc: "Latest smartphone with powerful performance." },
    { id: 8, name: "Keyboard", price: 2999, image: "images/keyboard.jpg", desc: "Mechanical keyboard with RGB lighting." },
    { id: 9, name: "Mouse", price: 999, image: "images/mouse.jpg", desc: "Smooth and precise wireless mouse." },
    { id: 10, name: "Smart Watch", price: 2499, image: "images/watch.jpg", desc: "Track your health and notifications easily." }
];


// -------------------- HELPERS --------------------
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function getProductById(id) {
    return products.find(p => p.id == id);
}


// -------------------- PRODUCT LIST --------------------
function loadProducts() {
    const container = document.getElementById("products");
    if (!container) return;

    container.innerHTML = products.map(product => `
    <div class="card">
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p>${product.desc}</p>
      <p>₹${product.price}</p>
      <button onclick="viewProduct(${product.id})">View</button>
    </div>
  `).join("");
}


// -------------------- NAVIGATION --------------------
function viewProduct(id) {
    localStorage.setItem("selectedProduct", id);
    window.location.href = "product.html";
}


// -------------------- PRODUCT DETAIL --------------------
function loadProductDetail() {
    const container = document.getElementById("productDetail");
    if (!container) return;

    const id = localStorage.getItem("selectedProduct");
    if (!id) return container.innerHTML = "No product selected";

    const product = getProductById(id);
    if (!product) return container.innerHTML = "Product not found";

    container.innerHTML = `
    <div class="detail-card">
      <img src="${product.image}">
      <div>
        <h2>${product.name}</h2>
        <p class="desc">${product.desc}</p>
        <p>₹${product.price}</p>

        <div class="quantity">
          <button onclick="changeQty(-1)">-</button>
          <span id="qty">1</span>
          <button onclick="changeQty(1)">+</button>
        </div>

        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

// -------------------- SEARCH --------------------
function searchProducts() {
    const query = document.getElementById("searchInput").value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query)
    );

    const container = document.getElementById("products");

    container.innerHTML = filtered.map(product => `
    <div class="card">
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p>${product.desc}</p>
      <p>₹${product.price}</p>
      <button onclick="viewProduct(${product.id})">View</button>
    </div>
  `).join("");
}


// -------------------- QUANTITY --------------------
let qty = 1;

function changeQty(val) {
    qty = Math.max(1, qty + val);
    document.getElementById("qty").innerText = qty;
}


// -------------------- CART --------------------
function addToCart(id) {
    let cart = getCart();
    const existing = cart.find(item => item.id == id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id, qty });
    }

    qty = 1; 

    saveCart(cart);
    showToast("Added to cart");
    updateCartCount();
}


// -------------------- CART PAGE --------------------
function loadCart() {
    const container = document.getElementById("cartItems");
    if (!container) return;

    let cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = `
    <p style="text-align:center;">Your cart is empty</p>
    <div style="text-align:center;">
      <button onclick="window.location.href='index.html'">Go Shopping</button>
    </div>
  `;
        return;
    }

    let total = 0;

    container.innerHTML = cart.map(item => {
        const product = getProductById(item.id);
        if (!product) return "";

        total += product.price * item.qty;

        return `
        <div class="cart-item">
        <img src="${product.image}">

        <div class="cart-info">
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <p>₹${product.price} × ${item.qty}</p>
        </div>

        <button onclick="removeItem(${item.id})">Remove</button>
        </div>
    `;
    }).join("");

    const totalEl = document.getElementById("total");
    if (totalEl) totalEl.innerText = "Total: ₹" + total;
}


// -------------------- REMOVE ITEM --------------------
function removeItem(id) {
    let cart = getCart().filter(item => item.id != id);
    saveCart(cart);
    loadCart();
    updateCartCount();
}


// -------------------- CHECKOUT --------------------
function loadCheckout() {
    const totalEl = document.getElementById("checkoutTotal");
    if (!totalEl) return;

    let total = 0;

    getCart().forEach(item => {
        const product = getProductById(item.id);
        total += product.price * item.qty;
    });

    totalEl.innerText = "Total: ₹" + total;
}


function placeOrder() {
    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;

    if (!name || !address) {
        showToast("Fill all fields");
        return;
    }

    localStorage.removeItem("cart");
    showToast("Order placed!");
    setTimeout(() => window.location.href = "index.html", 1000);
}


// -------------------- UI HELPERS --------------------
function showToast(msg) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = msg;
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2000);
}

function updateCartCount() {
    const el = document.getElementById("cartCount");
    if (!el) return;

    let count = 0;
    getCart().forEach(item => count += item.qty);

    el.innerText = count;
}


// -------------------- INIT --------------------
loadProducts();
loadProductDetail();
loadCart();
loadCheckout();
updateCartCount();