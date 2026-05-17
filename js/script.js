const state = {
  cart: JSON.parse(localStorage.getItem("lunaCart") || "[]"),
  search: "",
  category: "All",
  sort: "featured"
};

const els = {
  productGrid: document.querySelector("[data-product-grid]"),
  collectionGrid: document.querySelector("[data-collection-grid]"),
  categoryFilter: document.querySelector("#categoryFilter"),
  sortFilter: document.querySelector("#sortFilter"),
  searchInput: document.querySelector("#searchInput"),
  productTotal: document.querySelector("[data-product-total]"),
  emptyState: document.querySelector("[data-empty-state]"),
  cartCount: document.querySelector("[data-cart-count]"),
  cartDrawer: document.querySelector("[data-cart-drawer]"),
  cartOverlay: document.querySelector("[data-cart-overlay]"),
  cartItems: document.querySelector("[data-cart-items]"),
  cartTotal: document.querySelector("[data-cart-total]"),
  toast: document.querySelector("[data-toast]"),
  mobileMenuBtn: document.querySelector(".mobile-menu-btn"),
  primaryNav: document.querySelector(".primary-nav")
};

function money(value) {
  return `${STORE_CONFIG.currency} ${Number(value).toLocaleString("en-US")}`;
}

function saveCart() {
  localStorage.setItem("lunaCart", JSON.stringify(state.cart));
}

function getCartQuantity() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return product ? sum + product.price * item.quantity : sum;
  }, 0);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => els.toast.classList.remove("show"), 2300);
}

function renderCollections() {
  els.collectionGrid.innerHTML = COLLECTIONS.map(collection => `
    <button class="collection-card" type="button" data-collection="${collection.category}">
      <span aria-hidden="true">${collection.icon}</span>
      <strong>${collection.name}</strong>
      <small>${collection.text}</small>
    </button>
  `).join("");
}

function renderCategoryOptions() {
  const categories = ["All", ...new Set(PRODUCTS.map(product => product.category))];
  els.categoryFilter.innerHTML = categories.map(category => `<option value="${category}">${category}</option>`).join("");
}

function getFilteredProducts() {
  let products = [...PRODUCTS];

  if (state.category !== "All") {
    products = products.filter(product => product.category === state.category);
  }

  if (state.search.trim()) {
    const term = state.search.toLowerCase().trim();
    products = products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    );
  }

  products.sort((a, b) => {
    if (state.sort === "price-low") return a.price - b.price;
    if (state.sort === "price-high") return b.price - a.price;
    if (state.sort === "name") return a.name.localeCompare(b.name);
    return Number(b.featured) - Number(a.featured);
  });

  return products;
}

function renderProducts() {
  const products = getFilteredProducts();
  els.productTotal.textContent = `${products.length} product${products.length === 1 ? "" : "s"} shown`;
  els.emptyState.hidden = products.length !== 0;

  els.productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-art" style="--tone-a:${product.tones[0]};--tone-b:${product.tones[1]};">
        <span aria-hidden="true">${product.icon}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <div class="product-top">
          <strong class="product-title">${product.name}</strong>
          <span class="product-price">${money(product.price)}</span>
        </div>
        <p>${product.description}</p>
        <div class="product-actions">
          <button class="button button-dark" type="button" data-add-to-cart="${product.id}">Add to cart</button>
          <select class="quantity-select" aria-label="Quantity for ${product.name}" data-qty-for="${product.id}">
            ${[1,2,3,4,5,6,7,8,9].map(num => `<option value="${num}">${num}</option>`).join("")}
          </select>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  els.cartCount.textContent = getCartQuantity();
  els.cartTotal.textContent = money(getCartTotal());

  if (!state.cart.length) {
    els.cartItems.innerHTML = `<p class="empty-state">Your cart is empty.</p>`;
    return;
  }

  els.cartItems.innerHTML = state.cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return "";
    return `
      <div class="cart-line">
        <div class="cart-line-art" style="--tone-a:${product.tones[0]};--tone-b:${product.tones[1]};">${product.icon}</div>
        <div>
          <h3>${product.name}</h3>
          <small>${money(product.price)} × ${item.quantity}</small>
        </div>
        <div class="cart-line-controls" aria-label="Cart controls for ${product.name}">
          <button type="button" data-decrease="${product.id}" aria-label="Decrease ${product.name}">−</button>
          <strong>${item.quantity}</strong>
          <button type="button" data-increase="${product.id}" aria-label="Increase ${product.name}">+</button>
          <button type="button" data-remove="${product.id}" aria-label="Remove ${product.name}">×</button>
        </div>
      </div>
    `;
  }).join("");
}

function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = state.cart.find(item => item.id === productId);
  if (existing) existing.quantity += quantity;
  else state.cart.push({ id: productId, quantity });
  saveCart();
  renderCart();
  showToast(`${product.name} added to cart`);
}

function updateQuantity(productId, change) {
  const item = state.cart.find(cartItem => cartItem.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter(cartItem => cartItem.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

function openCart() {
  document.body.classList.add("cart-open");
  els.cartOverlay.hidden = false;
  els.cartDrawer.classList.add("open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.body.classList.remove("cart-open");
  els.cartOverlay.hidden = true;
  els.cartDrawer.classList.remove("open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
}

function checkoutOnWhatsApp() {
  if (!state.cart.length) {
    showToast("Your cart is empty");
    return;
  }

  const orderLines = state.cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return product ? `• ${product.name} x ${item.quantity} = ${money(product.price * item.quantity)}` : "";
  }).filter(Boolean).join("\n");

  const message = `Hello ${STORE_CONFIG.storeName}, I want to place this order:\n\n${orderLines}\n\nSubtotal: ${money(getCartTotal())}\n\n${STORE_CONFIG.deliveryNote}\n\nMy name:\nMy city:\nMy address:`;
  const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
}

function setupContactLinks() {
  const whatsappLinks = document.querySelectorAll("[data-whatsapp-link]");
  const emailLinks = document.querySelectorAll("[data-email-link]");
  const instagramLinks = document.querySelectorAll("[data-instagram-link]");

  whatsappLinks.forEach(link => {
    link.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}`;
  });
  emailLinks.forEach(link => {
    link.href = `mailto:${STORE_CONFIG.email}?subject=${encodeURIComponent("Order question")}`;
  });
  instagramLinks.forEach(link => {
    link.href = STORE_CONFIG.instagramUrl;
  });
}

function setupEvents() {
  document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add-to-cart]");
    const collectionButton = event.target.closest("[data-collection]");

    if (addButton) {
      const id = addButton.dataset.addToCart;
      const qtySelect = document.querySelector(`[data-qty-for="${id}"]`);
      addToCart(id, Number(qtySelect?.value || 1));
    }

    if (collectionButton) {
      state.category = collectionButton.dataset.collection;
      els.categoryFilter.value = state.category;
      renderProducts();
      document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
    }

    if (event.target.closest("[data-open-cart]")) openCart();
    if (event.target.closest("[data-close-cart]") || event.target === els.cartOverlay) closeCart();

    const increase = event.target.closest("[data-increase]");
    const decrease = event.target.closest("[data-decrease]");
    const remove = event.target.closest("[data-remove]");
    if (increase) updateQuantity(increase.dataset.increase, 1);
    if (decrease) updateQuantity(decrease.dataset.decrease, -1);
    if (remove) removeFromCart(remove.dataset.remove);
  });

  els.searchInput.addEventListener("input", event => {
    state.search = event.target.value;
    renderProducts();
  });

  els.categoryFilter.addEventListener("change", event => {
    state.category = event.target.value;
    renderProducts();
  });

  els.sortFilter.addEventListener("change", event => {
    state.sort = event.target.value;
    renderProducts();
  });

  document.querySelector("[data-checkout]").addEventListener("click", checkoutOnWhatsApp);
  document.querySelector("[data-clear-cart]").addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderCart();
    showToast("Cart cleared");
  });

  document.querySelector("[data-newsletter-form]").addEventListener("submit", event => {
    event.preventDefault();
    event.currentTarget.reset();
    showToast("Thanks! Connect this form to your email platform later.");
  });

  els.mobileMenuBtn.addEventListener("click", () => {
    const isOpen = els.primaryNav.classList.toggle("open");
    els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".primary-nav a").forEach(link => {
    link.addEventListener("click", () => {
      els.primaryNav.classList.remove("open");
      els.mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function init() {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  renderCollections();
  renderCategoryOptions();
  renderProducts();
  renderCart();
  setupContactLinks();
  setupEvents();
}

init();
