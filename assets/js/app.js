const CONFIG = {
  whatsappNumber: "5493865228991",
  instagramUrl: "https://www.instagram.com/bk.fixstore",
  concepcionShippingCost: 1000,
  cartStorageKey: "bkfix_cart_v2",
  checkoutFormStorageKey: "bkfix_checkout_form_v2",
  imageBasePath: "imagen/"
};

const CATEGORIES = [
  { id: "todos", name: "Todos los productos" },
  { id: "cargadores", name: "Cargadores" },
  { id: "cables", name: "Cables" },
  { id: "auriculares", name: "Auriculares" },
  { id: "fundas", name: "Fundas" },
  { id: "templados", name: "Vidrios Templados" },
  { id: "cubre-camaras", name: "Cubre Cámaras" }
];

const PRODUCTS = [
  {
    id: "cabezal-20w",
    title: "Cabezal Carga Rápida 20W USB-C",
    category: "cargadores",
    categoryLabel: "Cargadores",
    price: 10000,
    oldPrice: 15000,
    sale: true,
    note: "Carga rápida eficiente para uso diario",
    image: "Cabezal-20w.png",
    featured: 1,
    specs: [
      { label: "Potencia máxima", value: "20W" },
      { label: "Puerto de salida", value: "USB-C (PD)" },
      { label: "Incluye cable", value: "No (solo cabezal)" },
      { label: "Compatibilidad", value: "iPhone y equipos USB-C" }
    ]
  },
  {
    id: "cargador-25w",
    title: "Cargador Completo Carga Rápida 25W USB-C + Cable C a Lightning",
    category: "cargadores",
    categoryLabel: "Cargadores",
    price: 12000,
    oldPrice: 18000,
    sale: true,
    note: "Incluye cabezal 25W y cable USB-C a Lightning",
    image: "Cargador-Completo-Carga-Rapido-25W-USB-C.png",
    featured: 2,
    specs: [
      { label: "Potencia máxima", value: "25W" },
      { label: "Contenido", value: "Cabezal USB-C + Cable C a Lightning" },
      { label: "Tipo de carga", value: "Carga rápida" },
      { label: "Uso recomendado", value: "Hogar, oficina o viaje" }
    ]
  },
  {
    id: "cable-lightning",
    title: "Cable USB-C a Lightning",
    category: "cables",
    categoryLabel: "Cables",
    price: 4000,
    oldPrice: null,
    sale: false,
    note: "Carga y sincronización estable",
    image: "Cables-C-a-Lightning.png",
    featured: 3,
    specs: [
      { label: "Conectores", value: "USB-C a Lightning" },
      { label: "Función", value: "Carga y transferencia de datos" },
      { label: "Compatibilidad", value: "iPhone con puerto Lightning" }
    ]
  },
  {
    id: "cable-cc",
    title: "Cable USB-C a USB-C 1M",
    category: "cables",
    categoryLabel: "Cables",
    price: 5000,
    oldPrice: null,
    sale: false,
    note: "Largo ideal de 1 metro",
    image: "Cables-C-a-C-1M.png",
    featured: 4,
    specs: [
      { label: "Conectores", value: "USB-C a USB-C" },
      { label: "Longitud", value: "1 metro (1M)" },
      { label: "Compatibilidad", value: "Android, iPhone 15+ y cargadores USB-C" }
    ]
  },
  {
    id: "airpods-pro-2",
    title: "AirPods Pro 2",
    category: "auriculares",
    categoryLabel: "Auriculares",
    price: 25000,
    oldPrice: 30000,
    sale: true,
    note: "Sonido nítido y estuche de carga",
    image: "Airpods-pro-2.png",
    featured: 5,
    specs: [
      { label: "Formato", value: "In-ear inalámbricos" },
      { label: "Estuche", value: "Estuche de carga portátil" },
      { label: "Conectividad", value: "Bluetooth" },
      { label: "Uso", value: "Música, videos y llamadas" }
    ]
  },
  {
    id: "earpods-lightning",
    title: "EarPods Conector Lightning",
    category: "auriculares",
    categoryLabel: "Auriculares",
    price: 12000,
    oldPrice: 15000,
    sale: true,
    note: "Conexión directa sin demoras",
    image: "Earpods-Lightning.png",
    featured: 6,
    specs: [
      { label: "Conexión", value: "Conector Lightning" },
      { label: "Latencia", value: "Cero demora (conexión por cable)" },
      { label: "Controles", value: "Control integrado en el cable" }
    ]
  },
  {
    id: "funda-magsafe",
    title: "Funda Silicone Case y Antishock MagSafe",
    category: "fundas",
    categoryLabel: "Fundas",
    price: 5000,
    oldPrice: null,
    sale: false,
    note: "Colores a consultar · Elegí tu modelo",
    image: "funda-silicone-magsafe.png",
    featured: 7,
    specs: [
      { label: "Material / Tipo", value: "Silicon Case / Antishock" },
      { label: "Compatibilidad magnética", value: "Aro / sistema MagSafe" },
      { label: "Colores", value: "A consultar por WhatsApp" }
    ]
  },
  {
    id: "funda-magsafe-opaca",
    title: "Fundas MagSafe Opacas",
    category: "fundas",
    categoryLabel: "Fundas",
    price: 7000,
    oldPrice: null,
    sale: false,
    note: "Consultar colores disponibles y modelos",
    image: "imagen/Fundas-MagSafe-Opacas.png",
    featured: 8,
    specs: [
      { label: "Acabado / Tipo", value: "Opaca con aro magnético MagSafe" },
      { label: "Colores", value: "Consultar colores disponibles por WhatsApp" },
      { label: "Modelos", value: "Consultar disponibilidad (iPhone 11 al 18 Pro Max)" }
    ]
  },
  {
    id: "templados-9d",
    title: "Vidrios Templados Antiespías y 9D",
    category: "templados",
    categoryLabel: "Templados",
    price: 4000,
    oldPrice: null,
    sale: false,
    note: "Elegí modelo y tipo (9D o Antiespía)",
    image: "Templados-9D-Antiespias.png",
    featured: 9,
    specs: [
      { label: "Variantes", value: "Antiespías y 9D" },
      { label: "Protección", value: "Rayones y golpes leves de pantalla" },
      { label: "Modelos", value: "iPhone 11 al 18 Pro Max" }
    ]
  },
  {
    id: "cubre-camaras-17",
    title: "Protector de Cámaras 17 PRO / 17 PRO MAX",
    category: "cubre-camaras",
    categoryLabel: "Cubre Cámaras",
    price: 7000,
    oldPrice: null,
    sale: false,
    note: "Protección para lentes traseros",
    image: "Cubre-Camaras-17-PRO-17-PRO-MAX.png",
    featured: 10,
    specs: [
      { label: "Modelos compatibles", value: "17 PRO / 17 PRO MAX" },
      { label: "Zona protegida", value: "Módulo de cámaras traseras" },
      { label: "Transparencia", value: "Alta claridad óptica" }
    ]
  }
];

/* ==========================================================================
   Helpers de Almacenamiento, Variantes, Imágenes y Formato
   ========================================================================== */
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignorar errores si el almacenamiento está bloqueado
  }
}

function requiresModelSelection(product) {
  return Boolean(product && (product.category === "fundas" || product.category === "templados"));
}

function requiresTemperedTypeSelection(product) {
  return Boolean(product && product.category === "templados");
}

function formatProductVariantTitle(baseTitle, model = "", variantType = "") {
  const parts = [model, variantType].map((v) => String(v || "").trim()).filter(Boolean);
  return parts.length > 0 ? `${baseTitle} (${parts.join(" · ")})` : baseTitle;
}

function sanitizeCart(rawCart) {
  if (!Array.isArray(rawCart)) return [];
  return rawCart
    .filter((item) => item && typeof item.productId === "string" && PRODUCTS.some((p) => p.id === item.productId))
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const qty = Math.max(1, Math.min(99, parseInt(item.qty, 10) || 1));
      const model = typeof item.model === "string" ? item.model.trim() : "";
      const variantType = typeof item.variantType === "string" ? item.variantType.trim() : "";
      const variantSuffix = [model, variantType].filter(Boolean).join("__");
      const cartKey = variantSuffix ? `${product.id}__${variantSuffix}` : product.id;

      return {
        id: cartKey,
        productId: product.id,
        title: formatProductVariantTitle(product.title, model, variantType),
        model,
        variantType,
        price: product.price,
        qty
      };
    });
}

function formatARS(value) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(value);
}

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

function getImageCandidates(imageFile) {
  if (!imageFile) return [];
  if (imageFile.startsWith("http") || imageFile.startsWith("imagen/")) {
    return [imageFile];
  }
  const baseName = imageFile.replace(/\.(png|jpg|jpeg|webp)$/i, "");
  return [
    `${CONFIG.imageBasePath}${imageFile}`,
    `${CONFIG.imageBasePath}${baseName}.png`,
    `${CONFIG.imageBasePath}${baseName}.jpg`,
    `${CONFIG.imageBasePath}${baseName}.jpeg`,
    `${CONFIG.imageBasePath}${baseName}.webp`
  ];
}

function applyImageFallback(imgEl, imageFile, placeholderHtml) {
  if (!imgEl) return;
  const candidates = getImageCandidates(imageFile);
  if (candidates.length === 0) return;

  let index = 0;
  imgEl.src = candidates[0];

  imgEl.onerror = () => {
    index += 1;
    if (index < candidates.length) {
      imgEl.src = candidates[index];
      return;
    }
    imgEl.onerror = null;
    imgEl.style.display = "none";
    if (placeholderHtml && imgEl.parentElement) {
      imgEl.parentElement.innerHTML = placeholderHtml;
    }
  };
}

function buildWhatsappUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* ==========================================================================
   Estado de la Aplicación
   ========================================================================== */
const DEFAULT_CHECKOUT_FORM = {
  customerName: "",
  customerStreet: "",
  customerNeighborhood: "",
  paymentMethod: "Efectivo"
};

const savedForm = readStorage(CONFIG.checkoutFormStorageKey, {});

const state = {
  category: "todos",
  onlySale: false,
  search: "",
  sort: "featured",
  shippingZone: "concepcion",
  checkoutForm: {
    ...DEFAULT_CHECKOUT_FORM,
    ...(savedForm && typeof savedForm === "object" ? savedForm : {})
  },
  cart: sanitizeCart(readStorage(CONFIG.cartStorageKey, [])),
  quickViewProductId: null,
  quickViewQty: 1
};

/* ==========================================================================
   Referencias al DOM
   ========================================================================== */
const dom = {
  heroFeaturedImg: document.getElementById("heroFeaturedImg"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  mainNav: document.getElementById("mainNav"),
  salePillBtn: document.getElementById("salePillBtn"),
  onlySaleToggleBtn: document.getElementById("onlySaleToggleBtn"),
  sortSelect: document.getElementById("sortSelect"),
  catalogHeading: document.getElementById("catalogHeading"),
  resultsCounter: document.getElementById("resultsCounter"),
  productsGrid: document.getElementById("productsGrid"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),

  // Carrito
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartCount: document.getElementById("cartCount"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  shippingZoneSelect: document.getElementById("shippingZoneSelect"),
  shippingZoneNote: document.getElementById("shippingZoneNote"),
  addressFieldsWrapper: document.getElementById("addressFieldsWrapper"),
  neighborhoodFieldWrapper: document.getElementById("neighborhoodFieldWrapper"),
  customerNameInput: document.getElementById("customerNameInput"),
  customerStreetInput: document.getElementById("customerStreetInput"),
  customerNeighborhoodInput: document.getElementById("customerNeighborhoodInput"),
  paymentMethodSelect: document.getElementById("paymentMethodSelect"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartShipping: document.getElementById("cartShipping"),
  cartTotal: document.getElementById("cartTotal"),
  checkoutWhatsappBtn: document.getElementById("checkoutWhatsappBtn"),
  clearCartBtn: document.getElementById("clearCartBtn"),

  // Modal Vista Rápida
  quickViewModal: document.getElementById("quickViewModal"),
  closeQuickViewBtn: document.getElementById("closeQuickViewBtn"),
  qvSaleBadge: document.getElementById("qvSaleBadge"),
  qvImage: document.getElementById("qvImage"),
  qvCategory: document.getElementById("qvCategory"),
  qvTitle: document.getElementById("qvTitle"),
  qvPrice: document.getElementById("qvPrice"),
  qvOldPrice: document.getElementById("qvOldPrice"),
  qvDiscountTag: document.getElementById("qvDiscountTag"),
  qvNote: document.getElementById("qvNote"),
  qvSpecsBox: document.getElementById("qvSpecsBox"),
  qvSpecsList: document.getElementById("qvSpecsList"),
  qvModelBox: document.getElementById("qvModelBox"),
  qvModelSelect: document.getElementById("qvModelSelect"),
  qvTypeFieldGroup: document.getElementById("qvTypeFieldGroup"),
  qvTypeSelect: document.getElementById("qvTypeSelect"),
  qvColorConsultNote: document.getElementById("qvColorConsultNote"),
  qvQtyMinus: document.getElementById("qvQtyMinus"),
  qvQtyValue: document.getElementById("qvQtyValue"),
  qvQtyPlus: document.getElementById("qvQtyPlus"),
  qvAddToCartBtn: document.getElementById("qvAddToCartBtn"),
  qvWhatsappBtn: document.getElementById("qvWhatsappBtn"),

  // Toast
  toast: document.getElementById("toast")
};

let toastTimer = null;

function showToast(text) {
  if (!dom.toast) return;
  dom.toast.textContent = text;
  dom.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 2600);
}

/* ==========================================================================
   Filtrado y Renderizado del Catálogo
   ========================================================================== */
function getFilteredProducts() {
  const q = normalizeText(state.search);

  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = state.category === "todos" || p.category === state.category;
    const matchesSale = !state.onlySale || Boolean(p.sale);
    const matchesSearch =
      !q ||
      normalizeText(p.title).includes(q) ||
      normalizeText(p.categoryLabel).includes(q) ||
      normalizeText(p.note).includes(q) ||
      normalizeText(p.id).includes(q);
    return matchesCategory && matchesSale && matchesSearch;
  });

  if (state.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (state.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (state.sort === "name-asc") {
    return [...filtered].sort((a, b) => a.title.localeCompare(b.title, "es"));
  }
  return [...filtered].sort((a, b) => a.featured - b.featured);
}

function renderProducts() {
  if (!dom.productsGrid) return;

  const filtered = getFilteredProducts();
  const activeCatObj = CATEGORIES.find((c) => c.id === state.category);

  if (dom.catalogHeading) {
    const baseHeading =
      state.category === "todos" ? "Catálogo de Productos" : activeCatObj?.name || "Catálogo";
    dom.catalogHeading.textContent = state.onlySale ? `${baseHeading} · En Oferta` : baseHeading;
  }

  if (dom.resultsCounter) {
    dom.resultsCounter.textContent =
      filtered.length === 1
        ? "Mostrando 1 producto"
        : `Mostrando ${filtered.length} productos`;
  }

  if (filtered.length === 0) {
    dom.productsGrid.innerHTML = "";
    if (dom.emptyState) dom.emptyState.hidden = false;
    return;
  }

  if (dom.emptyState) dom.emptyState.hidden = true;

  dom.productsGrid.innerHTML = filtered
    .map((p) => {
      const needsModel = requiresModelSelection(p);
      return `
        <article class="product-card" data-category="${p.category}" data-product="${p.id}">
          ${p.sale ? `<span class="badge sale">Oferta</span>` : ""}
          <div class="product-media" data-qv-id="${p.id}" role="button" tabindex="0" aria-label="Ver detalles de ${p.title}">
            <img alt="${p.title}" loading="lazy" />
          </div>
          <h3 class="product-title" data-qv-id="${p.id}">${p.title}</h3>
          <p class="product-price">
            <strong>${formatARS(p.price)}</strong>
            ${p.oldPrice ? `<del>${formatARS(p.oldPrice)}</del>` : ""}
          </p>
          ${p.note ? `<p class="product-note">${p.note}</p>` : ""}
          <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}">
            <i class="fa-solid ${needsModel ? "fa-mobile-screen-button" : "fa-cart-plus"}" aria-hidden="true"></i>
            ${needsModel ? "Elegir Modelo" : "Agregar al Carrito"}
          </button>
        </article>
      `;
    })
    .join("");

  const fallbackIcon =
    '<i class="fa-solid fa-image" style="font-size:2rem;color:#64748b" aria-hidden="true"></i>';

  dom.productsGrid.querySelectorAll(".product-card").forEach((card) => {
    const prodId = card.dataset.product;
    const prod = PRODUCTS.find((item) => item.id === prodId);
    const imgEl = card.querySelector(".product-media img");
    if (prod && imgEl) {
      applyImageFallback(imgEl, prod.image, fallbackIcon);
    }
  });

  dom.productsGrid.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = PRODUCTS.find((p) => p.id === btn.dataset.addId);
      if (requiresModelSelection(prod)) {
        openQuickView(prod.id);
        return;
      }
      addToCart(btn.dataset.addId, 1);
    });
  });

  dom.productsGrid.querySelectorAll("[data-qv-id]").forEach((el) => {
    el.addEventListener("click", () => openQuickView(el.dataset.qvId));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openQuickView(el.dataset.qvId);
      }
    });
  });
}

function setCategory(categoryId) {
  state.category = categoryId;

  document.querySelectorAll(".pill-btn[data-category]").forEach((pill) => {
    const isActive = pill.dataset.category === categoryId;
    pill.classList.toggle("active", isActive);
    pill.setAttribute("aria-selected", String(isActive));
  });

  renderProducts();
}

function setOnlySale(active) {
  state.onlySale = Boolean(active);

  if (dom.onlySaleToggleBtn) {
    dom.onlySaleToggleBtn.classList.toggle("active", state.onlySale);
    dom.onlySaleToggleBtn.setAttribute("aria-pressed", String(state.onlySale));
  }

  if (dom.salePillBtn) {
    dom.salePillBtn.classList.toggle("active", state.onlySale);
    dom.salePillBtn.setAttribute("aria-pressed", String(state.onlySale));
  }

  renderProducts();
}

/* ==========================================================================
   Modal de Vista Rápida (Quick View)
   ========================================================================== */
function syncQuickViewWhatsappLink() {
  if (!dom.qvWhatsappBtn || !state.quickViewProductId) return;
  const product = PRODUCTS.find((p) => p.id === state.quickViewProductId);
  if (!product) return;

  const needsModel = requiresModelSelection(product);
  const needsType = requiresTemperedTypeSelection(product);
  const selectedModel = needsModel && dom.qvModelSelect ? dom.qvModelSelect.value.trim() : "";
  const selectedType = needsType && dom.qvTypeSelect ? dom.qvTypeSelect.value.trim() : "";
  const variantParts = [selectedModel, selectedType].filter(Boolean);
  const variantText = variantParts.length > 0 ? ` (${variantParts.join(" · ")})` : "";
  const colorNote = product.category === "fundas" ? " · Colores a consultar" : "";
  const qtyText = state.quickViewQty > 1 ? ` (${state.quickViewQty} unidades)` : "";
  const msg =
    `Hola *BK.FixStore*! Quería consultar por este producto:
` +
    `• *${product.title}*${variantText}${colorNote}${qtyText} — ${formatARS(product.price)}`;

  dom.qvWhatsappBtn.href = buildWhatsappUrl(msg);
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !dom.quickViewModal) return;

  state.quickViewProductId = product.id;
  state.quickViewQty = 1;

  if (dom.qvCategory) dom.qvCategory.textContent = product.categoryLabel;
  if (dom.qvTitle) dom.qvTitle.textContent = product.title;
  if (dom.qvPrice) dom.qvPrice.textContent = formatARS(product.price);
  if (dom.qvQtyValue) dom.qvQtyValue.textContent = "1";

  if (dom.qvNote) {
    dom.qvNote.textContent =
      product.note || "Accesorio seleccionado de calidad garantizada en BK.FixStore.";
  }

  if (dom.qvImage) {
    dom.qvImage.style.display = "";
    dom.qvImage.alt = product.title;
    applyImageFallback(dom.qvImage, product.image, null);
  }

  if (dom.qvSaleBadge) dom.qvSaleBadge.hidden = !product.sale;

  if (product.oldPrice && product.oldPrice > product.price) {
    const discountPct = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    if (dom.qvOldPrice) {
      dom.qvOldPrice.textContent = formatARS(product.oldPrice);
      dom.qvOldPrice.hidden = false;
    }
    if (dom.qvDiscountTag) {
      dom.qvDiscountTag.textContent = `-${discountPct}% OFF`;
      dom.qvDiscountTag.hidden = false;
    }
  } else {
    if (dom.qvOldPrice) dom.qvOldPrice.hidden = true;
    if (dom.qvDiscountTag) dom.qvDiscountTag.hidden = true;
  }

  if (dom.qvSpecsBox && dom.qvSpecsList) {
    const specs = Array.isArray(product.specs) ? product.specs : [];
    if (specs.length > 0) {
      dom.qvSpecsList.innerHTML = specs
        .map(
          (spec) => `
            <li>
              <span class="qv-spec-label">${spec.label}</span>
              <span class="qv-spec-value">${spec.value}</span>
            </li>
          `
        )
        .join("");
      dom.qvSpecsBox.hidden = false;
    } else {
      dom.qvSpecsList.innerHTML = "";
      dom.qvSpecsBox.hidden = true;
    }
  }

  if (dom.qvModelBox && dom.qvModelSelect) {
    const needsModel = requiresModelSelection(product);
    const needsType = requiresTemperedTypeSelection(product);

    dom.qvModelBox.hidden = !needsModel;
    dom.qvModelSelect.value = "";
    dom.qvModelSelect.classList.remove("input-error");

    if (dom.qvTypeFieldGroup) {
      dom.qvTypeFieldGroup.hidden = !needsType;
    }
    if (dom.qvTypeSelect) {
      dom.qvTypeSelect.value = "";
      dom.qvTypeSelect.classList.remove("input-error");
    }
    if (dom.qvColorConsultNote) {
      dom.qvColorConsultNote.hidden = product.category !== "fundas";
    }
  }

  syncQuickViewWhatsappLink();

  dom.quickViewModal.hidden = false;
  dom.quickViewModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (dom.closeQuickViewBtn) dom.closeQuickViewBtn.focus();
}

function closeQuickView() {
  if (!dom.quickViewModal) return;
  dom.quickViewModal.hidden = true;
  dom.quickViewModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  state.quickViewProductId = null;
}

/* ==========================================================================
   Gestión del Carrito y Envíos
   ========================================================================== */
function saveCartState() {
  writeStorage(CONFIG.cartStorageKey, state.cart);
}

function saveCheckoutFormState() {
  writeStorage(CONFIG.checkoutFormStorageKey, state.checkoutForm);
}

function syncShippingAddressFields() {
  const isDelivery = state.shippingZone === "concepcion" || state.shippingZone === "alrededores";

  if (dom.addressFieldsWrapper) {
    dom.addressFieldsWrapper.hidden = !isDelivery;
  }
  if (dom.neighborhoodFieldWrapper) {
    dom.neighborhoodFieldWrapper.hidden = !isDelivery;
  }
}

function clearFieldErrors() {
  [
    dom.customerNameInput,
    dom.customerStreetInput,
    dom.customerNeighborhoodInput
  ].forEach((input) => {
    if (input) input.classList.remove("input-error");
  });
}

function addToCart(productId, qty = 1, model = "", variantType = "") {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cleanModel = String(model || "").trim();
  const cleanVariantType = String(variantType || "").trim();
  const variantSuffix = [cleanModel, cleanVariantType].filter(Boolean).join("__");
  const cartKey = variantSuffix ? `${product.id}__${variantSuffix}` : product.id;
  const displayTitle = formatProductVariantTitle(product.title, cleanModel, cleanVariantType);
  const safeQty = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
  const existing = state.cart.find((item) => item.id === cartKey);

  if (existing) {
    existing.qty = Math.min(99, existing.qty + safeQty);
  } else {
    state.cart.push({
      id: cartKey,
      productId: product.id,
      title: displayTitle,
      model: cleanModel,
      variantType: cleanVariantType,
      price: product.price,
      qty: safeQty
    });
  }

  saveCartState();
  renderCart();
  showToast(
    safeQty > 1
      ? `Agregados ${safeQty}x ${displayTitle}`
      : `Agregado: ${displayTitle}`
  );
}

function updateItemQty(cartItemId, delta) {
  const idx = state.cart.findIndex((item) => item.id === cartItemId);
  if (idx === -1) return;

  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }

  saveCartState();
  renderCart();
}

function getShippingSummary(subtotal) {
  if (state.shippingZone === "concepcion") {
    const cost = subtotal > 0 ? CONFIG.concepcionShippingCost : 0;
    return {
      costText: formatARS(cost),
      noteText: "Envío tarifa fija dentro de Concepción.",
      totalText: formatARS(subtotal + cost),
      whatsappLine: `*Entrega:* Envío dentro de Concepción (${formatARS(CONFIG.concepcionShippingCost)})`
    };
  }
  if (state.shippingZone === "alrededores") {
    return {
      costText: "A concordar",
      noteText: "El costo de envío a alrededores se coordina por WhatsApp.",
      totalText: `${formatARS(subtotal)} + envío a concordar`,
      whatsappLine: "*Entrega:* Envío a zonas alrededores (precio a concordar)"
    };
  }
  return {
    costText: "$0",
    noteText: "Retiro o punto de encuentro sin costo.",
    totalText: formatARS(subtotal),
    whatsappLine: "*Entrega:* Retiro / Punto de encuentro ($0)"
  };
}

function renderCart() {
  const totalUnits = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = getShippingSummary(subtotal);

  if (dom.cartCount) dom.cartCount.textContent = String(totalUnits);
  if (dom.cartSubtotal) dom.cartSubtotal.textContent = formatARS(subtotal);
  if (dom.cartShipping) dom.cartShipping.textContent = shipping.costText;
  if (dom.shippingZoneNote) dom.shippingZoneNote.textContent = shipping.noteText;
  if (dom.cartTotal) dom.cartTotal.textContent = shipping.totalText;

  if (!dom.cartItemsContainer) return;

  if (state.cart.length === 0) {
    dom.cartItemsContainer.innerHTML = `
      <div class="empty-state" style="padding: 1.5rem 1rem;">
        <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
        <h3>Tu carrito está vacío</h3>
        <p>Agregá productos del catálogo para armar tu pedido.</p>
      </div>
    `;
    return;
  }

  dom.cartItemsContainer.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.title}</strong>
          <small class="muted">${formatARS(item.price)} c/u</small>
          <div class="qty-controls">
            <button type="button" data-qty-id="${item.id}" data-delta="-1" aria-label="Restar unidad">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-id="${item.id}" data-delta="1" aria-label="Sumar unidad">+</button>
          </div>
        </div>
        <strong>${formatARS(item.price * item.qty)}</strong>
      </div>
    `
    )
    .join("");

  dom.cartItemsContainer.querySelectorAll("[data-qty-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateItemQty(btn.dataset.qtyId, Number(btn.dataset.delta));
    });
  });
}

function openCart() {
  if (!dom.cartDrawer || !dom.cartBackdrop) return;
  dom.cartDrawer.classList.add("open");
  dom.cartDrawer.setAttribute("aria-hidden", "false");
  dom.cartBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  if (dom.openCartBtn) dom.openCartBtn.setAttribute("aria-expanded", "true");
}

function closeCart() {
  if (!dom.cartDrawer || !dom.cartBackdrop) return;
  dom.cartDrawer.classList.remove("open");
  dom.cartDrawer.setAttribute("aria-hidden", "true");
  dom.cartBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (dom.openCartBtn) dom.openCartBtn.setAttribute("aria-expanded", "false");
}

/* ==========================================================================
   Eventos e Inicialización
   ========================================================================== */
function bindEvents() {
  if (dom.heroFeaturedImg) {
    applyImageFallback(
      dom.heroFeaturedImg,
      "Cargador-Completo-Carga-Rapido-25W-USB-C.png",
      null
    );
  }

  // Buscador
  if (dom.searchInput) {
    dom.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = state.search.length === 0;
      renderProducts();
    });
  }

  if (dom.clearSearchBtn) {
    dom.clearSearchBtn.addEventListener("click", () => {
      state.search = "";
      if (dom.searchInput) {
        dom.searchInput.value = "";
        dom.searchInput.focus();
      }
      dom.clearSearchBtn.hidden = true;
      renderProducts();
    });
  }

  // Categorías rápidas
  document.querySelectorAll(".pill-btn[data-category]").forEach((pill) => {
    pill.addEventListener("click", () => setCategory(pill.dataset.category));
  });

  // Filtro rápido de ofertas
  if (dom.onlySaleToggleBtn) {
    dom.onlySaleToggleBtn.addEventListener("click", () => {
      setOnlySale(!state.onlySale);
    });
  }

  if (dom.salePillBtn) {
    dom.salePillBtn.addEventListener("click", () => {
      setOnlySale(!state.onlySale);
      const catalogoEl = document.getElementById("catalogo");
      if (catalogoEl) catalogoEl.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Ordenamiento
  if (dom.sortSelect) {
    dom.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });
  }

  // Reset filtros
  if (dom.resetFiltersBtn) {
    dom.resetFiltersBtn.addEventListener("click", () => {
      state.search = "";
      if (dom.searchInput) dom.searchInput.value = "";
      if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = true;
      setOnlySale(false);
      setCategory("todos");
    });
  }

  // Menú móvil
  if (dom.mobileMenuBtn && dom.mainNav) {
    dom.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = dom.mainNav.classList.toggle("open");
      dom.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    dom.mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        dom.mainNav.classList.remove("open");
        dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Carrito drawer
  if (dom.openCartBtn) dom.openCartBtn.addEventListener("click", openCart);
  if (dom.closeCartBtn) dom.closeCartBtn.addEventListener("click", closeCart);
  if (dom.cartBackdrop) dom.cartBackdrop.addEventListener("click", closeCart);

  // Sincronización del formulario del cliente
  const fieldBindings = [
    { el: dom.customerNameInput, key: "customerName" },
    { el: dom.customerStreetInput, key: "customerStreet" },
    { el: dom.customerNeighborhoodInput, key: "customerNeighborhood" },
    { el: dom.paymentMethodSelect, key: "paymentMethod" }
  ];

  fieldBindings.forEach(({ el, key }) => {
    if (!el) return;
    el.value = state.checkoutForm[key] ?? "";
    const eventName = el.tagName === "SELECT" ? "change" : "input";
    el.addEventListener(eventName, (e) => {
      state.checkoutForm[key] = e.target.value;
      el.classList.remove("input-error");
      saveCheckoutFormState();
    });
  });

  if (dom.shippingZoneSelect) {
    dom.shippingZoneSelect.addEventListener("change", (e) => {
      state.shippingZone = e.target.value;
      syncShippingAddressFields();
      clearFieldErrors();
      renderCart();
    });
  }

  syncShippingAddressFields();

  if (dom.clearCartBtn) {
    dom.clearCartBtn.addEventListener("click", () => {
      state.cart = [];
      saveCartState();
      renderCart();
      showToast("Carrito vaciado");
    });
  }

  // Envío detallado de pedido por WhatsApp
  if (dom.checkoutWhatsappBtn) {
    dom.checkoutWhatsappBtn.addEventListener("click", () => {
      if (state.cart.length === 0) {
        showToast("Agregá al menos un producto al carrito primero");
        return;
      }

      clearFieldErrors();

      const name = (state.checkoutForm.customerName || "").trim();
      const street = (state.checkoutForm.customerStreet || "").trim();
      const neighborhood = (state.checkoutForm.customerNeighborhood || "").trim();
      const payment = (state.checkoutForm.paymentMethod || "A coordinar").trim();

      const isDelivery = state.shippingZone === "concepcion" || state.shippingZone === "alrededores";

      if (!name) {
        if (dom.customerNameInput) {
          dom.customerNameInput.classList.add("input-error");
          dom.customerNameInput.focus();
        }
        showToast("Completá tu nombre y apellido para el pedido");
        return;
      }

      if (isDelivery && !street) {
        if (dom.customerStreetInput) {
          dom.customerStreetInput.classList.add("input-error");
          dom.customerStreetInput.focus();
        }
        showToast("Ingresá la calle y altura / numeración de entrega");
        return;
      }

      if (isDelivery && !neighborhood) {
        if (dom.customerNeighborhoodInput) {
          dom.customerNeighborhoodInput.classList.add("input-error");
          dom.customerNeighborhoodInput.focus();
        }
        showToast("Indicá el barrio o zona y referencias para ubicarte");
        return;
      }

      const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);
      const shipping = getShippingSummary(subtotal);
      const productLines = state.cart.map(
        (item) => `• ${item.qty}x ${item.title} (${formatARS(item.price * item.qty)})`
      );

      const clientLines = [
        `*Cliente:* ${name}`,
        isDelivery ? `*Calle y altura:* ${street}` : null,
        isDelivery ? `*Barrio / Zona y referencias:* ${neighborhood}` : null,
        `*Forma de pago:* ${payment}`
      ].filter(Boolean);

      const message =
        `Hola *BK.FixStore*! Quiero realizar este pedido:

` +
        `*Productos:*
` +
        productLines.join("") +
        `

*Datos de entrega y contacto:*
` +
        clientLines.join("") +
        `

${shipping.whatsappLine}` +
        `
*Total estimado: ${shipping.totalText}*`;

      window.open(buildWhatsappUrl(message), "_blank", "noopener,noreferrer");
    });
  }

  // Modal Vista Rápida
  if (dom.closeQuickViewBtn) {
    dom.closeQuickViewBtn.addEventListener("click", closeQuickView);
  }

  if (dom.quickViewModal) {
    dom.quickViewModal.addEventListener("click", (e) => {
      if (e.target === dom.quickViewModal) closeQuickView();
    });
  }

  if (dom.qvModelSelect) {
    dom.qvModelSelect.addEventListener("change", () => {
      dom.qvModelSelect.classList.remove("input-error");
      syncQuickViewWhatsappLink();
    });
  }

  if (dom.qvTypeSelect) {
    dom.qvTypeSelect.addEventListener("change", () => {
      dom.qvTypeSelect.classList.remove("input-error");
      syncQuickViewWhatsappLink();
    });
  }

  if (dom.qvQtyMinus) {
    dom.qvQtyMinus.addEventListener("click", () => {
      state.quickViewQty = Math.max(1, state.quickViewQty - 1);
      if (dom.qvQtyValue) dom.qvQtyValue.textContent = String(state.quickViewQty);
      syncQuickViewWhatsappLink();
    });
  }

  if (dom.qvQtyPlus) {
    dom.qvQtyPlus.addEventListener("click", () => {
      state.quickViewQty = Math.min(99, state.quickViewQty + 1);
      if (dom.qvQtyValue) dom.qvQtyValue.textContent = String(state.quickViewQty);
      syncQuickViewWhatsappLink();
    });
  }

  if (dom.qvAddToCartBtn) {
    dom.qvAddToCartBtn.addEventListener("click", () => {
      if (!state.quickViewProductId) return;
      const product = PRODUCTS.find((p) => p.id === state.quickViewProductId);
      if (!product) return;

      let selectedModel = "";
      let selectedType = "";

      if (requiresModelSelection(product)) {
        selectedModel = dom.qvModelSelect ? dom.qvModelSelect.value.trim() : "";
        if (!selectedModel) {
          if (dom.qvModelSelect) {
            dom.qvModelSelect.classList.add("input-error");
            dom.qvModelSelect.focus();
          }
          showToast("Seleccioná el modelo de iPhone");
          return;
        }
      }

      if (requiresTemperedTypeSelection(product)) {
        selectedType = dom.qvTypeSelect ? dom.qvTypeSelect.value.trim() : "";
        if (!selectedType) {
          if (dom.qvTypeSelect) {
            dom.qvTypeSelect.classList.add("input-error");
            dom.qvTypeSelect.focus();
          }
          showToast("Seleccioná el tipo de templado (9D o Antiespía)");
          return;
        }
      }

      addToCart(state.quickViewProductId, state.quickViewQty, selectedModel, selectedType);
      closeQuickView();
    });
  }

  // Tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (dom.quickViewModal && !dom.quickViewModal.hidden) {
        closeQuickView();
      }
      if (dom.cartDrawer && dom.cartDrawer.classList.contains("open")) {
        closeCart();
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  renderProducts();
  renderCart();
});
