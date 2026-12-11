// Reemplazá este número por tu WhatsApp real (código de país + área + número, sin + ni espacios)
const WHATSAPP_NUMBER = "5493865228991";
const CONCEPCION_SHIPPING_FEE = 1000;

const CATEGORIES = [
  { id: "cargadores", name: "Cargadores", icon: "fa-bolt", subtitle: "20W USB-C y 25W Completo" },
  { id: "cables", name: "Cables", icon: "fa-plug", subtitle: "C a Lightning y C a C 1M" },
  { id: "auriculares", name: "Auriculares", icon: "fa-headphones", subtitle: "AirPods Pro 2 y Earpods" },
  { id: "fundas", name: "Fundas", icon: "fa-mobile-screen", subtitle: "Silicone y Antishock MagSafe" },
  { id: "templados", name: "Templados", icon: "fa-shield-halved", subtitle: "Antiespías y 9D" },
  { id: "cubre-camaras", name: "Cubre Cámaras", icon: "fa-camera", subtitle: "17 PRO / 17 PRO MAX" }
];

const PRODUCTS = [
  {
    id: "cabezal-20w",
    title: "Cabezal Carga Rápido 20W USB-C",
    category: "cargadores",
    categoryLabel: "Cargadores",
    price: 10000,
    oldPrice: 15000,
    sale: true,
    note: "",
    image: "imagen/Cabezal-20w.png",
    featured: 1
  },
  {
    id: "cargador-25w",
    title: "Cargador Completo Carga Rápido 25W USB C + Cable C a Lightning",
    category: "cargadores",
    categoryLabel: "Cargadores",
    price: 12000,
    oldPrice: 18000,
    sale: true,
    note: "",
    image: "imagen/Cargador-Completo-Carga-Rapido-25W-USB-C.png",
    featured: 2
  },
  {
    id: "cable-lightning",
    title: "Cables C a Lightning",
    category: "cables",
    categoryLabel: "Cables",
    price: 4000,
    oldPrice: null,
    sale: false,
    note: "",
    image: "imagen/Cables-C-a-Lightning.png",
    featured: 3
  },
  {
    id: "cable-cc",
    title: "Cables C a C 1M",
    category: "cables",
    categoryLabel: "Cables",
    price: 5000,
    oldPrice: null,
    sale: false,
    note: "",
    image: "imagen/Cables-C-a-C-1M.png",
    featured: 4
  },
  {
    id: "airpods-pro-2",
    title: "Airpods Pro 2",
    category: "auriculares",
    categoryLabel: "Auriculares",
    price: 25000,
    oldPrice: 30000,
    sale: true,
    note: "",
    image: "imagen/Airpods-pro-2.png",
    featured: 5
  },
  {
    id: "earpods-lightning",
    title: "Earpods Lightning",
    category: "auriculares",
    categoryLabel: "Auriculares",
    price: 12000,
    oldPrice: 15000,
    sale: true,
    note: "",
    image: "imagen/Earpods-Lightning.png",
    featured: 6
  },
  {
    id: "funda-magsafe",
    title: "Funda Silicone Case y Antishock MagSafe",
    category: "fundas",
    categoryLabel: "Fundas",
    price: 5000,
    oldPrice: null,
    sale: false,
    note: "",
    image: "imagen/funda-silicone-magsafe.png",
    featured: 7
  },
  {
    id: "templados-9d",
    title: "Vidrios Templados Antiespias y 9D",
    category: "templados",
    categoryLabel: "Templados",
    price: 4000,
    oldPrice: null,
    sale: false,
    note: "Consultar modelos disponibles",
    image: "imagen/Templados-9D-Antiespias.png",
    featured: 8
  },
  {
    id: "cubre-camaras-17",
    title: "Protector de Camaras 17 PRO / 17 PRO MAX",
    category: "cubre-camaras",
    categoryLabel: "Cubre Cámaras",
    price: 7000,
    oldPrice: null,
    sale: false,
    note: "",
    image: "imagen/Cubre-Camaras-17-PRO-17-PRO-MAX.png",
    featured: 9
  }
];

function loadSavedCart() {
  try {
    const raw = localStorage.getItem("bkfix_cart");
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

const state = {
  category: "todos",
  search: "",
  sort: "featured",
  shippingZone: "concepcion",
  cart: loadSavedCart()
};

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function formatARS(amount) {
  return "$" + Number(amount || 0).toLocaleString("es-AR");
}

// Referencias DOM
const categoriesGrid = document.getElementById("categoriesGrid");
const productsGrid = document.getElementById("productsGrid");
const emptyState = document.getElementById("emptyState");
const catalogHeading = document.getElementById("catalogHeading");
const resultsCount = document.getElementById("resultsCount");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const sortSelect = document.getElementById("sortSelect");

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItemsEl = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartShippingCostEl = document.getElementById("cartShippingCost");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const shippingZoneSelect = document.getElementById("shippingZoneSelect");
const shippingZoneNoteEl = document.getElementById("shippingZoneNote");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2500);
}

function renderCategories() {
  if (!categoriesGrid) return;
  categoriesGrid.innerHTML = CATEGORIES.map(
    (cat) => `
      <article class="category-card" data-select-category="${cat.id}" tabindex="0" role="button" aria-label="Filtrar por ${cat.name}">
        <i class="fa-solid ${cat.icon} category-icon" aria-hidden="true"></i>
        <h3>${cat.name}</h3>
        <span>${cat.subtitle}</span>
      </article>
    `
  ).join("");

  categoriesGrid.querySelectorAll("[data-select-category]").forEach((card) => {
    const handleSelect = () => {
      setCategory(card.dataset.selectCategory);
      const catalogoEl = document.getElementById("catalogo");
      if (catalogoEl) catalogoEl.scrollIntoView({ behavior: "smooth" });
    };
    card.addEventListener("click", handleSelect);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSelect();
      }
    });
  });
}

function getFilteredProducts() {
  const q = normalizeText(state.search);

  let list = PRODUCTS.filter((p) => {
    const matchesCategory = state.category === "todos" || p.category === state.category;
    const matchesSearch =
      !q ||
      normalizeText(p.title).includes(q) ||
      normalizeText(p.categoryLabel).includes(q) ||
      normalizeText(p.note).includes(q) ||
      normalizeText(p.id).includes(q);
    return matchesCategory && matchesSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else {
    list = [...list].sort((a, b) => a.featured - b.featured);
  }

  return list;
}

function renderProducts() {
  if (!productsGrid) return;

  const filtered = getFilteredProducts();
  const activeCatObj = CATEGORIES.find((c) => c.id === state.category);

  if (catalogHeading) {
    catalogHeading.textContent =
      state.category === "todos" ? "Catálogo de Productos" : activeCatObj?.name || "Catálogo";
  }

  if (resultsCount) {
    resultsCount.textContent = `Mostrando ${filtered.length} producto${filtered.length === 1 ? "" : "s"}`;
  }

  if (filtered.length === 0) {
    productsGrid.innerHTML = "";
    if (emptyState) emptyState.hidden = false;
    return;
  }

  if (emptyState) emptyState.hidden = true;

  productsGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card" data-category="${p.category}" data-product="${p.id}">
        ${p.sale ? `<span class="badge sale">Oferta</span>` : ""}
        <div class="product-media">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <h3 class="product-title">${p.title}</h3>
        <p class="product-price">
          <strong>${formatARS(p.price)}</strong>
          ${p.oldPrice ? `<del>${formatARS(p.oldPrice)}</del>` : ""}
        </p>
        ${p.note ? `<p class="product-note">${p.note}</p>` : ""}
        <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}">
          <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> Agregar al Carrito
        </button>
      </article>
    `
    )
    .join("");

  productsGrid.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.addId));
  });
}

function setCategory(category) {
  state.category = category;
  document.querySelectorAll(".pill-btn").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === category);
  });
  renderProducts();
}

// Carrito y envíos
function saveCart() {
  try {
    localStorage.setItem("bkfix_cart", JSON.stringify(state.cart));
  } catch (_) {}
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      qty: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`Agregado: ${product.title}`);
}

function updateQty(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const totalItems = state.cart.reduce((acc, item) => acc + item.qty, 0);
  if (cartCountEl) cartCountEl.textContent = String(totalItems);

  if (!cartItemsEl || !cartTotalEl) return;

  const isConcepcion = state.shippingZone === "concepcion";
  const shippingFee = isConcepcion ? CONCEPCION_SHIPPING_FEE : 0;

  if (shippingZoneNoteEl) {
    shippingZoneNoteEl.textContent = isConcepcion
      ? "Envíos a domicilio $1.000 solo zona dentro de Concepción, Tucumán."
      : "Zonas alrededores: a concordar precio.";
  }

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="muted">Tu carrito está vacío. Sumá accesorios desde el catálogo.</p>`;
    if (cartSubtotalEl) cartSubtotalEl.textContent = "$0";
    if (cartShippingCostEl) {
      cartShippingCostEl.textContent = isConcepcion ? formatARS(CONCEPCION_SHIPPING_FEE) : "A concordar precio";
    }
    cartTotalEl.textContent = "$0";
    return;
  }

  let subtotal = 0;
  cartItemsEl.innerHTML = state.cart
    .map((item, idx) => {
      const itemSubtotal = item.price * item.qty;
      subtotal += itemSubtotal;
      return `
        <div class="cart-item">
          <div>
            <strong>${item.title}</strong>
            <div class="muted">${formatARS(item.price)} c/u</div>
            <div class="qty-controls">
              <button type="button" data-idx="${idx}" data-delta="-1" aria-label="Restar">-</button>
              <span>${item.qty}</span>
              <button type="button" data-idx="${idx}" data-delta="1" aria-label="Sumar">+</button>
            </div>
          </div>
          <strong>${formatARS(itemSubtotal)}</strong>
        </div>
      `;
    })
    .join("");

  if (cartSubtotalEl) cartSubtotalEl.textContent = formatARS(subtotal);
  if (cartShippingCostEl) {
    cartShippingCostEl.textContent = isConcepcion ? formatARS(shippingFee) : "A concordar precio";
  }

  const totalWithShipping = subtotal + shippingFee;
  cartTotalEl.textContent = isConcepcion
    ? formatARS(totalWithShipping)
    : `${formatARS(subtotal)} + envío a concordar`;

  cartItemsEl.querySelectorAll("button[data-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateQty(Number(btn.dataset.idx), Number(btn.dataset.delta));
    });
  });
}

function toggleCart(open) {
  if (!cartDrawer || !overlay) return;
  cartDrawer.classList.toggle("open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
  overlay.hidden = !open;
}

if (shippingZoneSelect) {
  shippingZoneSelect.addEventListener("change", (e) => {
    state.shippingZone = e.target.value;
    renderCart();
  });
}

// Eventos de filtros y búsqueda
document.querySelectorAll(".pill-btn").forEach((pill) => {
  pill.addEventListener("click", () => setCategory(pill.dataset.category));
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    if (clearSearchBtn) clearSearchBtn.hidden = !state.search;
    renderProducts();
  });
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    clearSearchBtn.hidden = true;
    renderProducts();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });
}

const resetFiltersBtn = document.getElementById("resetFiltersBtn");
if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    state.search = "";
    if (searchInput) searchInput.value = "";
    if (clearSearchBtn) clearSearchBtn.hidden = true;
    setCategory("todos");
  });
}

const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
if (openCartBtn) openCartBtn.addEventListener("click", () => toggleCart(true));
if (closeCartBtn) closeCartBtn.addEventListener("click", () => toggleCart(false));
if (overlay) overlay.addEventListener("click", () => toggleCart(false));

const checkoutWhatsappBtn = document.getElementById("checkoutWhatsappBtn");
if (checkoutWhatsappBtn) {
  checkoutWhatsappBtn.addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Agregá al menos un producto al carrito primero");
      return;
    }

    let subtotal = 0;
    const lines = state.cart.map((item) => {
      const sub = item.price * item.qty;
      subtotal += sub;
      return `• ${item.qty}x ${item.title} (${formatARS(sub)})`;
    });

    const isConcepcion = state.shippingZone === "concepcion";
    const shippingLine = isConcepcion
      ? `Envío a domicilio (dentro de Concepción, Tucumán): ${formatARS(CONCEPCION_SHIPPING_FEE)}`
      : `Envío (zonas alrededores): a concordar precio`;
    const totalLine = isConcepcion
      ? `*Total estimado: ${formatARS(subtotal + CONCEPCION_SHIPPING_FEE)}*`
      : `*Subtotal productos: ${formatARS(subtotal)}* (envío a concordar precio)`;

    const msg =
      `Hola *BK.FixStore*! Quiero realizar este pedido:\n\n` +
      lines.join("\n") +
      `\n\n${shippingLine}\n${totalLine}`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
}

// Menú móvil
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Inicialización
renderCategories();
renderProducts();
renderCart();