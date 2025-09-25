// Products
const products = [
  {id: 1, title: "T-Shirt", price: 500, category: "clothing", images: ["assets/tee1.jpg","assets/tee2.jpg"]},
  {id: 2, title: "Shoes", price: 1200, category: "shoes", images: ["assets/shoes1.jpg","assets/shoes2.jpg"]},
  {id: 3, title: "Wallet", price: 700, category: "accessories", images: ["assets/wallet1.jpg","assets/wallet2.jpg"]},
  {id: 4, title: "Ear Buds", price: 1800, category: "electronics", images: ["assets/earbuds1.jpg","assets/earbuds2.jpg"]},
  {id: 5, title: "Sunglasses", price: 900, category: "accessories", images: ["assets/sunglasses1.jpg","assets/sunglasses2.jpg"]},
  {id: 6, title: "Smart Watch", price: 2500, category: "electronics", images: ["assets/smartwatch1.jpg","assets/smartwatch2.jpg"]},
  {id: 7, title: "Jacket", price: 2200, category: "clothing", images: ["assets/jacket1.jpg","assets/jacket2.jpg"]},
  {id: 8, title: "Backpack", price: 1500, category: "accessories", images: ["assets/backpack1.jpg","assets/backpack2.jpg"]}
];

// Elements
const productList = document.getElementById("product-list");
const search = document.getElementById("search");
const category = document.getElementById("category");
const sort = document.getElementById("sort");
const themeToggle = document.getElementById("theme-toggle");

const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const closeCart = document.getElementById("close-cart");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("close-modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalPrice = document.getElementById("modal-price");
const addToCartModal = document.getElementById("add-to-cart-modal");

const prevImgBtn = document.getElementById("prev-img");
const nextImgBtn = document.getElementById("next-img");

let cart = [];
let currentImages = [];
let currentIndex = 0;
let currentProduct = null;

// Render products
function renderProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.images[0]}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    card.onclick = () => openModal(p);
    productList.appendChild(card);
  });
}

// Cart
function addToCart(id) {
  const prod = products.find(p => p.id === id);
  cart.push(prod);
  currentProduct = prod;
  updateCart();
}
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(p => {
    total += p.price;
    const li = document.createElement("li");
    li.textContent = `${p.title} - ₹${p.price}`;
    cartItems.appendChild(li);
  });
  cartTotal.textContent = `Total: ₹${total}`;
  cartCount.textContent = cart.length;
}

// Modal
function openModal(product) {
  currentProduct = product;
  modalTitle.textContent = product.title;
  modalPrice.textContent = `₹${product.price}`;
  currentImages = product.images;
  currentIndex = 0;
  modalImage.src = currentImages[currentIndex];
  modal.classList.remove("hidden");
}

prevImgBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  modalImage.src = currentImages[currentIndex];
};
nextImgBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % currentImages.length;
  modalImage.src = currentImages[currentIndex];
};

addToCartModal.onclick = () => {
  cart.push(currentProduct);
  updateCart();
  modal.classList.add("hidden");
};

closeModal.onclick = () => modal.classList.add("hidden");

// Cart toggle
cartBtn.onclick = () => cartModal.classList.toggle("hidden");
closeCart.onclick = () => cartModal.classList.add("hidden");

// Filters
function applyFilters() {
  let filtered = [...products];
  if(search.value) filtered = filtered.filter(p => p.title.toLowerCase().includes(search.value.toLowerCase()));
  if(category.value !== "all") filtered = filtered.filter(p => p.category === category.value);
  if(sort.value === "price-asc") filtered.sort((a,b)=>a.price-b.price);
  if(sort.value === "price-desc") filtered.sort((a,b)=>b.price-a.price);
  if(sort.value === "name") filtered.sort((a,b)=>a.title.localeCompare(b.title));
  renderProducts(filtered);
}

search.oninput = applyFilters;
category.onchange = applyFilters;
sort.onchange = applyFilters;

// Theme toggle
themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
};
if(localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

// Initialize
renderProducts(products);
