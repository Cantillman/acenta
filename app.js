const defaultProducts = [
  {
    id: "p1",
    name: "Pulse Pro ANC Kablosuz Kulaklık",
    category: "Teknoloji",
    price: 4299,
    oldPrice: 5499,
    rating: 4.8,
    reviews: 1240,
    stock: 18,
    fast: true,
    tags: ["çok satan", "indirim"],
    colors: ["#111827", "#d1d5db", "#0f766e"],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    description: "Aktif gürültü engelleme, 42 saat pil ömrü ve çoklu cihaz bağlantısı ile premium dinleme deneyimi.",
  },
  {
    id: "p2",
    name: "AeroBook 14 Hafif Dizüstü",
    category: "Teknoloji",
    price: 38990,
    oldPrice: 42990,
    rating: 4.7,
    reviews: 812,
    stock: 9,
    fast: false,
    tags: ["profesyonel", "indirim"],
    colors: ["#cbd5e1", "#111827"],
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    description: "Uzun pil süresi, yüksek çözünürlüklü ekran ve iş akışları için sessiz performans.",
  },
  {
    id: "p3",
    name: "Tempo X Akıllı Saat",
    category: "Teknoloji",
    price: 6490,
    oldPrice: 0,
    rating: 4.6,
    reviews: 534,
    stock: 24,
    fast: true,
    tags: ["yeni"],
    colors: ["#0f172a", "#ef4444", "#f8fafc"],
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    description: "Spor takibi, uyku analizi ve 7 gün pil ömrü ile günlük ritmini takip eder.",
  },
  {
    id: "p4",
    name: "Nordic Lounge Koltuk",
    category: "Ev Yaşam",
    price: 18490,
    oldPrice: 21990,
    rating: 4.9,
    reviews: 426,
    stock: 6,
    fast: false,
    tags: ["tasarım", "indirim"],
    colors: ["#b99a7b", "#475569", "#f1f5f9"],
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80",
    description: "Masif ayak, leke tutmayan kumaş ve modern salonlar için sade form.",
  },
  {
    id: "p5",
    name: "Luma Seramik Masa Lambası",
    category: "Ev Yaşam",
    price: 2390,
    oldPrice: 0,
    rating: 4.5,
    reviews: 318,
    stock: 35,
    fast: true,
    tags: ["stokta"],
    colors: ["#f8fafc", "#facc15", "#164e63"],
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description: "Üç renk sıcaklığı, dokunmatik kontrol ve çalışma masaları için yumuşak aydınlatma.",
  },
  {
    id: "p6",
    name: "BrewMate Barista Kahve Seti",
    category: "Ev Yaşam",
    price: 7890,
    oldPrice: 9290,
    rating: 4.8,
    reviews: 642,
    stock: 11,
    fast: true,
    tags: ["hediyelik", "indirim"],
    colors: ["#1f2937", "#a16207", "#e5e7eb"],
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    description: "Pour-over ekipmanları, hassas tartı ve öğütücü ile evde nitelikli kahve keyfi.",
  },
  {
    id: "p7",
    name: "Orbit Günlük Spor Ayakkabı",
    category: "Moda",
    price: 3290,
    oldPrice: 4190,
    rating: 4.6,
    reviews: 975,
    stock: 28,
    fast: true,
    tags: ["çok satan", "indirim"],
    colors: ["#f8fafc", "#111827", "#ef4444"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    description: "Hafif taban, nefes alan saya ve gün boyu konfor için destekli iç yapı.",
  },
  {
    id: "p8",
    name: "Atlas Şehir Sırt Çantası",
    category: "Moda",
    price: 2790,
    oldPrice: 0,
    rating: 4.7,
    reviews: 453,
    stock: 31,
    fast: true,
    tags: ["su geçirmez"],
    colors: ["#0f172a", "#334155", "#f59e0b"],
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
    description: "Laptop bölmesi, gizli cep ve su itici kumaş ile şehir için güvenli taşıma.",
  },
  {
    id: "p9",
    name: "Silk Touch Bakım Kutusu",
    category: "Kozmetik",
    price: 1890,
    oldPrice: 2490,
    rating: 4.4,
    reviews: 289,
    stock: 42,
    fast: true,
    tags: ["indirim"],
    colors: ["#fecdd3", "#f8fafc", "#a855f7"],
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
    description: "Nemlendirici, serum ve temizleyici içeren hassas ciltlere uygun günlük set.",
  },
  {
    id: "p10",
    name: "TrailMax Katlanır Bisiklet",
    category: "Spor",
    price: 21990,
    oldPrice: 0,
    rating: 4.5,
    reviews: 192,
    stock: 5,
    fast: false,
    tags: ["sınırlı stok"],
    colors: ["#0f766e", "#111827", "#e5e7eb"],
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80",
    description: "Alüminyum kadro, disk fren ve pratik katlama mekanizması ile şehir rotaları için ideal.",
  },
  {
    id: "p11",
    name: "StudioFit Yoga Mat Seti",
    category: "Spor",
    price: 1490,
    oldPrice: 1990,
    rating: 4.7,
    reviews: 370,
    stock: 50,
    fast: true,
    tags: ["indirim"],
    colors: ["#14b8a6", "#f97316", "#312e81"],
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=900&q=80",
    description: "Kaymaz yüzey, taşıma askısı ve blok desteği ile ev antrenmanlarına hazır set.",
  },
  {
    id: "p12",
    name: "ChefLine Döküm Tencere",
    category: "Mutfak",
    price: 3690,
    oldPrice: 4590,
    rating: 4.9,
    reviews: 508,
    stock: 16,
    fast: true,
    tags: ["şef seçimi", "indirim"],
    colors: ["#b91c1c", "#111827", "#f8fafc"],
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
    description: "Isı tutan döküm gövde, emaye kaplama ve tüm ocak tipleriyle uyumlu mutfak klasiği.",
  },
];

let products = JSON.parse(localStorage.getItem("novamart-products") || "null") || defaultProducts;

const demoAccounts = [
  {
    role: "customer",
    name: "Örnek Müşteri",
    email: "musteri@novamart.test",
    password: "musteri123",
  },
  {
    role: "admin",
    name: "Mağaza Yöneticisi",
    email: "admin@novamart.test",
    password: "admin123",
  },
];

const seededOrders = [
  {
    id: "NM-2406",
    customer: "Örnek Müşteri",
    email: "musteri@novamart.test",
    total: 12870,
    status: "Hazırlanıyor",
    items: "Pulse Pro ANC Kablosuz Kulaklık, StudioFit Yoga Mat Seti",
    date: "15 Haziran 2026",
  },
  {
    id: "NM-2405",
    customer: "Zeynep Kaya",
    email: "zeynep@example.com",
    total: 21990,
    status: "Kargoda",
    items: "TrailMax Katlanır Bisiklet",
    date: "14 Haziran 2026",
  },
];

const defaultSiteSettings = {
  brandName: "NovaMart",
  brandInitial: "N",
  primaryColor: "#0f766e",
  accentColor: "#d95f43",
  announcementText: "15 Haziran kampanyası: 1.500 TL ve üzeri alışverişte ücretsiz teslimat",
  announcementButton: "Hızlı ödeme",
  searchPlaceholder: "Kulaklık, sandalye, çanta ara",
  heroEyebrow: "Canlı mağaza vitrini",
  heroTitle: "Aradığın ürünü bul, sepete ekle, ödemeyi tamamla.",
  latestTitle: "En güncel ürünler",
  dailyDealProductId: "p1",
  dailyDealEyebrow: "Günlük teklif",
  dailyDealTitle: "Pulse Pro kulaklıkta %22 indirim",
  dailyDealText: "Aktif gürültü engelleme, 42 saat pil ve aynı gün kargo.",
  shippingThreshold: 1500,
  shippingFee: 89,
  couponCode: "HOSGELDIN10",
  couponDiscount: 10,
  storeScore: "4.8",
  storeResponse: "18 dk",
  storeShipping: "98%",
  benefitDelivery: "Aynı gün teslimat",
  benefitPayment: "Güvenli ödeme",
  benefitReturn: "30 gün iade",
  operationsEyebrow: "Satıcı paneli özeti",
  operationsTitle: "Stok, kampanya ve teslimat performansı tek ekranda.",
  todayOrders: "126",
  preparingPackages: "32",
  lowStockAlerts: "7",
  campaignConversion: "14.8%",
  supportEyebrow: "Müşteri deneyimi",
  supportTitle: "Canlı destek, kolay iade ve takip numarası hazır.",
  supportText:
    "Demo akışında sipariş tamamlandığında müşteriye tahmini teslimat, ödeme özeti ve destek kanalı tek ekranda sunulur.",
};

let siteSettings = {
  ...defaultSiteSettings,
  ...(JSON.parse(localStorage.getItem("novamart-settings") || "null") || {}),
};

const state = {
  cart: JSON.parse(localStorage.getItem("novamart-cart") || "[]"),
  wishlist: new Set(JSON.parse(localStorage.getItem("novamart-wishlist") || "[]")),
  session: JSON.parse(localStorage.getItem("novamart-session") || "null"),
  orders: JSON.parse(localStorage.getItem("novamart-orders") || "null") || seededOrders,
  category: "all",
  sort: "popular",
  maxPrice: 50000,
  search: "",
  fastOnly: false,
  discountOnly: false,
  coupon: "",
};

const currency = new Intl.NumberFormat("tr-TR", {
  maximumFractionDigits: 0,
});

const selectors = {
  accountButton: document.querySelector("#accountButton"),
  productGrid: document.querySelector("#productGrid"),
  categorySelect: document.querySelector("#categorySelect"),
  categoryPills: document.querySelector("#categoryPills"),
  latestTicker: document.querySelector("#latestTicker"),
  searchInput: document.querySelector("#searchInput"),
  sortSelect: document.querySelector("#sortSelect"),
  priceRange: document.querySelector("#priceRange"),
  priceValue: document.querySelector("#priceValue"),
  fastDelivery: document.querySelector("#fastDelivery"),
  discountOnly: document.querySelector("#discountOnly"),
  resultTitle: document.querySelector("#resultTitle"),
  resultCount: document.querySelector("#resultCount"),
  clearFilters: document.querySelector("#clearFilters"),
  cartDrawer: document.querySelector("#cartDrawer"),
  cartItems: document.querySelector("#cartItems"),
  cartCount: document.querySelector("#cartCount"),
  wishlistCount: document.querySelector("#wishlistCount"),
  couponInput: document.querySelector("#couponInput"),
  couponMessage: document.querySelector("#couponMessage"),
  subtotal: document.querySelector("#subtotal"),
  discount: document.querySelector("#discount"),
  shipping: document.querySelector("#shipping"),
  total: document.querySelector("#total"),
  quickView: document.querySelector("#quickView"),
  authModal: document.querySelector("#authModal"),
  authForm: document.querySelector("#authForm"),
  authMessage: document.querySelector("#authMessage"),
  accountPanel: document.querySelector("#accountPanel"),
  adminPanel: document.querySelector("#adminPanel"),
  accountTitle: document.querySelector("#accountTitle"),
  accountStatus: document.querySelector("#accountStatus"),
  accountEmail: document.querySelector("#accountEmail"),
  accountWishlist: document.querySelector("#accountWishlist"),
  accountOrderCount: document.querySelector("#accountOrderCount"),
  customerOrders: document.querySelector("#customerOrders"),
  adminMetrics: document.querySelector("#adminMetrics"),
  adminProducts: document.querySelector("#adminProducts"),
  adminOrders: document.querySelector("#adminOrders"),
  settingsForm: document.querySelector("#settingsForm"),
  dailyDealProductSelect: document.querySelector("#dailyDealProductSelect"),
  productForm: document.querySelector("#productForm"),
  checkoutModal: document.querySelector("#checkoutModal"),
  checkoutItems: document.querySelector("#checkoutItems"),
  toast: document.querySelector("#toast"),
};

function formatPrice(value) {
  return `${currency.format(value)} TL`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

function inferMediaType(source = "", mimeType = "") {
  if (mimeType.startsWith("video/")) return "video";
  if (/^data:video\//i.test(source)) return "video";
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(source)) return "video";
  return "image";
}

function getMediaSource(product) {
  return product.image || "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=900&q=80";
}

function getEditableMediaValue(product) {
  const source = getMediaSource(product);
  return source.startsWith("data:") ? "" : source;
}

function getMediaType(product) {
  return product.mediaType || inferMediaType(getMediaSource(product));
}

function renderProductMedia(product, variant = "card") {
  const source = escapeHtml(getMediaSource(product));
  const label = escapeHtml(product.name);
  const mediaType = getMediaType(product);

  if (mediaType === "video") {
    const controls = variant === "quick" ? "controls" : "";
    return `
      <video src="${source}" ${controls} muted playsinline preload="metadata" aria-label="${label} videosu"></video>
      <span class="media-type-badge">Video</span>
    `;
  }

  return `<img src="${source}" alt="${label}" loading="lazy" />`;
}

function renderMiniMedia(product) {
  const source = escapeHtml(getMediaSource(product));
  const label = escapeHtml(product.name);

  if (getMediaType(product) === "video") {
    return `<video class="media-thumb" src="${source}" muted playsinline preload="metadata" aria-label="${label} videosu"></video>`;
  }

  return `<img class="media-thumb" src="${source}" alt="${label}" />`;
}

function renderLatestMedia(product) {
  const source = escapeHtml(getMediaSource(product));
  const label = escapeHtml(product.name);

  if (getMediaType(product) === "video") {
    return `<video src="${source}" muted playsinline preload="metadata" aria-label="${label} videosu"></video>`;
  }

  return `<img src="${source}" alt="${label}" loading="lazy" />`;
}

function getCategories() {
  return ["all", ...new Set(products.map((product) => product.category))];
}

function getProduct(id) {
  return products.find((product) => product.id === id);
}

function saveState() {
  localStorage.setItem("novamart-cart", JSON.stringify(state.cart));
  localStorage.setItem("novamart-wishlist", JSON.stringify([...state.wishlist]));
  localStorage.setItem("novamart-session", JSON.stringify(state.session));
  localStorage.setItem("novamart-orders", JSON.stringify(state.orders));
}

function saveProducts() {
  try {
    localStorage.setItem("novamart-products", JSON.stringify(products));
    return true;
  } catch (error) {
    showToast("Medya dosyası tarayıcı depolama alanı için büyük. Daha kısa dosya veya URL kullan.");
    return false;
  }
}

function saveSettings() {
  localStorage.setItem("novamart-settings", JSON.stringify(siteSettings));
}

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
}

function applySiteSettings() {
  document.documentElement.style.setProperty("--primary", siteSettings.primaryColor);
  document.documentElement.style.setProperty("--primary-dark", siteSettings.primaryColor);
  document.documentElement.style.setProperty("--coral", siteSettings.accentColor);
  document.title = `${siteSettings.brandName} | Kapsamlı E-Ticaret Sitesi`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", siteSettings.supportText);

  setText("#announcementText", siteSettings.announcementText);
  setText("#announcementButton", siteSettings.announcementButton);
  setText("#brandMark", siteSettings.brandInitial);
  setText("#brandName", siteSettings.brandName);
  document.querySelector(".brand")?.setAttribute("aria-label", `${siteSettings.brandName} ana sayfa`);
  selectors.searchInput.placeholder = siteSettings.searchPlaceholder;

  setText("#heroEyebrow", siteSettings.heroEyebrow);
  setText("#heroTitle", siteSettings.heroTitle);
  setText("#latestTitle", siteSettings.latestTitle);

  if (!getProduct(siteSettings.dailyDealProductId) && products[0]) {
    siteSettings.dailyDealProductId = products[0].id;
  }

  const dailyProduct = getProduct(siteSettings.dailyDealProductId) || products[0];
  if (dailyProduct) {
    document.querySelector("#dailyDealMedia").innerHTML = renderProductMedia(dailyProduct);
    document.querySelector("[data-add-featured]").dataset.addFeatured = dailyProduct.id;
  }
  setText("#dailyDealEyebrow", siteSettings.dailyDealEyebrow);
  setText("#dailyDealTitle", siteSettings.dailyDealTitle);
  setText("#dailyDealText", siteSettings.dailyDealText);

  setText("#storeScoreValue", siteSettings.storeScore);
  setText("#storeResponseValue", siteSettings.storeResponse);
  setText("#storeShippingValue", siteSettings.storeShipping);
  setText("#benefitDelivery", siteSettings.benefitDelivery);
  setText("#benefitPayment", siteSettings.benefitPayment);
  setText("#benefitReturn", siteSettings.benefitReturn);

  setText("#operationsEyebrow", siteSettings.operationsEyebrow);
  setText("#operationsTitle", siteSettings.operationsTitle);
  setText("#todayOrdersValue", siteSettings.todayOrders);
  setText("#preparingPackagesValue", siteSettings.preparingPackages);
  setText("#lowStockAlertsValue", siteSettings.lowStockAlerts);
  setText("#campaignConversionValue", siteSettings.campaignConversion);

  setText("#supportEyebrow", siteSettings.supportEyebrow);
  setText("#supportTitle", siteSettings.supportTitle);
  setText("#supportText", siteSettings.supportText);

  selectors.couponInput.placeholder = `Kupon kodu: ${siteSettings.couponCode}`;
  populateSettingsForm();
}

function populateDailyDealOptions() {
  if (!selectors.dailyDealProductSelect) return;

  selectors.dailyDealProductSelect.innerHTML = products
    .map((product) => `<option value="${product.id}">${escapeHtml(product.name)}</option>`)
    .join("");
}

function populateSettingsForm() {
  if (!selectors.settingsForm) return;

  populateDailyDealOptions();
  Object.entries(siteSettings).forEach(([key, value]) => {
    if (selectors.settingsForm.elements[key]) {
      selectors.settingsForm.elements[key].value = value;
    }
  });
}

function settingsFromForm(form) {
  const formData = new FormData(form);
  return {
    ...siteSettings,
    brandName: formData.get("brandName").toString().trim() || defaultSiteSettings.brandName,
    brandInitial: formData.get("brandInitial").toString().trim().slice(0, 2) || defaultSiteSettings.brandInitial,
    primaryColor: formData.get("primaryColor").toString() || defaultSiteSettings.primaryColor,
    accentColor: formData.get("accentColor").toString() || defaultSiteSettings.accentColor,
    announcementText: formData.get("announcementText").toString().trim(),
    announcementButton: formData.get("announcementButton").toString().trim(),
    searchPlaceholder: formData.get("searchPlaceholder").toString().trim(),
    heroEyebrow: formData.get("heroEyebrow").toString().trim(),
    heroTitle: formData.get("heroTitle").toString().trim(),
    latestTitle: formData.get("latestTitle").toString().trim(),
    dailyDealProductId: formData.get("dailyDealProductId").toString(),
    dailyDealEyebrow: formData.get("dailyDealEyebrow").toString().trim(),
    dailyDealTitle: formData.get("dailyDealTitle").toString().trim(),
    dailyDealText: formData.get("dailyDealText").toString().trim(),
    shippingThreshold: Math.max(Number(formData.get("shippingThreshold")), 0),
    shippingFee: Math.max(Number(formData.get("shippingFee")), 0),
    couponCode: formData.get("couponCode").toString().trim().toUpperCase(),
    couponDiscount: Math.min(Math.max(Number(formData.get("couponDiscount")), 0), 90),
    storeScore: formData.get("storeScore").toString().trim(),
    storeResponse: formData.get("storeResponse").toString().trim(),
    storeShipping: formData.get("storeShipping").toString().trim(),
    benefitDelivery: formData.get("benefitDelivery").toString().trim(),
    benefitPayment: formData.get("benefitPayment").toString().trim(),
    benefitReturn: formData.get("benefitReturn").toString().trim(),
    operationsEyebrow: formData.get("operationsEyebrow").toString().trim(),
    operationsTitle: formData.get("operationsTitle").toString().trim(),
    todayOrders: formData.get("todayOrders").toString().trim(),
    preparingPackages: formData.get("preparingPackages").toString().trim(),
    lowStockAlerts: formData.get("lowStockAlerts").toString().trim(),
    campaignConversion: formData.get("campaignConversion").toString().trim(),
    supportEyebrow: formData.get("supportEyebrow").toString().trim(),
    supportTitle: formData.get("supportTitle").toString().trim(),
    supportText: formData.get("supportText").toString().trim(),
  };
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    if (!product) return sum;
    return sum + product.price * item.qty;
  }, 0);
  const activeCoupon = siteSettings.couponCode.trim().toUpperCase();
  const discountRate = Math.min(Math.max(Number(siteSettings.couponDiscount), 0), 90) / 100;
  const discount = state.coupon === activeCoupon ? Math.round(subtotal * discountRate) : 0;
  const shipping = subtotal === 0 || subtotal >= Number(siteSettings.shippingThreshold) ? 0 : Number(siteSettings.shippingFee);
  return {
    subtotal,
    discount,
    shipping,
    total: Math.max(subtotal - discount + shipping, 0),
  };
}

function filteredProducts() {
  const query = state.search.trim().toLocaleLowerCase("tr-TR");
  const filtered = products.filter((product) => {
    const matchesCategory = state.category === "all" || product.category === state.category;
    const matchesSearch =
      !query ||
      product.name.toLocaleLowerCase("tr-TR").includes(query) ||
      product.category.toLocaleLowerCase("tr-TR").includes(query) ||
      product.description.toLocaleLowerCase("tr-TR").includes(query);
    const matchesPrice = product.price <= state.maxPrice;
    const matchesFast = !state.fastOnly || product.fast;
    const matchesDiscount = !state.discountOnly || product.oldPrice > product.price;
    return matchesCategory && matchesSearch && matchesPrice && matchesFast && matchesDiscount;
  });

  return filtered.sort((a, b) => {
    if (state.sort === "priceAsc") return a.price - b.price;
    if (state.sort === "priceDesc") return b.price - a.price;
    if (state.sort === "rating") return b.rating - a.rating;
    return b.reviews - a.reviews;
  });
}

function renderCategories() {
  const categories = getCategories();
  selectors.categorySelect.innerHTML = categories
    .map((category) => `<option value="${category}">${category === "all" ? "Tüm kategoriler" : category}</option>`)
    .join("");
  selectors.categorySelect.value = state.category;

  selectors.categoryPills.innerHTML = categories
    .map(
      (category) => `
        <button class="category-pill ${state.category === category ? "active" : ""}" type="button" data-category="${category}">
          ${category === "all" ? "Tüm ürünler" : category}
        </button>
      `,
    )
    .join("");

  document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.classList.toggle("active", link.dataset.navCategory === state.category);
  });
}

function renderLatestTicker() {
  const latest = products.slice(0, 8);
  const tickerItems = [...latest, ...latest];

  selectors.latestTicker.innerHTML = tickerItems
    .map(
      (product) => `
        <button class="latest-item" type="button" data-view="${product.id}">
          <span class="latest-media">${renderLatestMedia(product)}</span>
          <span class="latest-copy">
            <strong>${escapeHtml(product.name)}</strong>
            <small>${escapeHtml(product.category)} / ${formatPrice(product.price)}</small>
          </span>
        </button>
      `,
    )
    .join("");
}

function renderProducts() {
  const list = filteredProducts();
  selectors.resultTitle.textContent = state.category === "all" ? "Tüm ürünler" : state.category;
  selectors.resultCount.textContent = `${list.length} ürün`;

  if (!list.length) {
    selectors.productGrid.innerHTML = `<div class="empty-state">Bu filtrelerle eşleşen ürün bulunamadı.</div>`;
    return;
  }

  selectors.productGrid.innerHTML = list
    .map((product) => {
      const hasDiscount = product.oldPrice > product.price;
      const badges = [
        product.fast ? "24 saatte" : "",
        hasDiscount ? "indirim" : "",
        ...product.tags.filter((tag) => tag !== "indirim"),
      ].filter(Boolean);

      return `
        <article class="product-card" data-product-card="${product.id}" aria-label="${escapeHtml(product.name)} özelliklerini aç">
          <div class="product-media">
            <div class="badge-row">
              ${badges
                .slice(0, 2)
                .map((badge) => `<span class="badge ${badge === "indirim" ? "discount" : ""}">${badge}</span>`)
                .join("")}
            </div>
            <button class="icon-button favorite-toggle ${state.wishlist.has(product.id) ? "active" : ""}" type="button" data-favorite="${product.id}" aria-label="Favoriye ekle">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M20.8 5.5a5.4 5.4 0 0 0-7.7 0L12 6.6l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7L12 22l8.8-8.8a5.4 5.4 0 0 0 0-7.7Z" />
              </svg>
            </button>
            ${renderProductMedia(product)}
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span>${product.category}</span>
              <span>${product.stock} stok</span>
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div>
              <div class="rating-row">Puan ${product.rating}<span>${product.reviews} yorum</span></div>
              <div class="price-row">
                <strong>${formatPrice(product.price)}</strong>
                ${hasDiscount ? `<span>${formatPrice(product.oldPrice)}</span>` : ""}
              </div>
            </div>
            <div class="card-actions">
              <button class="primary-button" type="button" data-add="${product.id}">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Sepete ekle
              </button>
              <button class="icon-button" type="button" data-view="${product.id}" aria-label="Ürün detayını aç">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function getProductFeatures(product) {
  const hasDiscount = product.oldPrice > product.price;
  const discountRate = hasDiscount ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
  return [
    ["Kategori", product.category],
    ["Stok", product.stock > 0 ? `${product.stock} adet stokta` : "Stokta yok"],
    ["Teslimat", product.fast ? "24 saatte kargo" : "Standart kargo"],
    ["Puan", `${product.rating} / ${product.reviews} yorum`],
    ["İndirim", hasDiscount ? `%${discountRate} avantaj` : "Liste fiyatı"],
    ["Medya", getMediaType(product) === "video" ? "Ürün videosu var" : "Ürün fotoğrafı var"],
    ["Etiketler", product.tags.length ? product.tags.join(", ") : "Etiket yok"],
  ];
}

function renderQuickFeatures(product) {
  return `
    <h3>Ürün özellikleri</h3>
    <div>
      ${getProductFeatures(product)
        .map(
          ([label, value]) => `
            <span>${escapeHtml(label)}</span>
            <strong>${escapeHtml(value)}</strong>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderCart() {
  state.cart = state.cart.filter((item) => getProduct(item.id));
  const totals = calculateTotals();
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);

  selectors.cartCount.textContent = count;
  selectors.wishlistCount.textContent = state.wishlist.size;

  if (!state.cart.length) {
    selectors.cartItems.innerHTML = `<div class="empty-state">Sepetin henüz boş.</div>`;
    selectors.checkoutItems.innerHTML = `<div class="empty-state">Ödeme için sepete ürün ekle.</div>`;
  } else {
    selectors.cartItems.innerHTML = state.cart.map(renderCartLine).join("");
    selectors.checkoutItems.innerHTML = state.cart.map(renderCheckoutLine).join("");
  }

  selectors.subtotal.textContent = formatPrice(totals.subtotal);
  selectors.discount.textContent = totals.discount ? `-${formatPrice(totals.discount)}` : "0 TL";
  selectors.shipping.textContent = totals.shipping === 0 ? "Ücretsiz" : formatPrice(totals.shipping);
  selectors.total.textContent = formatPrice(totals.total);

  document.querySelector("#checkoutSubtotal").textContent = formatPrice(totals.subtotal);
  document.querySelector("#checkoutDiscount").textContent = totals.discount ? `-${formatPrice(totals.discount)}` : "0 TL";
  document.querySelector("#checkoutShipping").textContent = totals.shipping === 0 ? "Ücretsiz" : formatPrice(totals.shipping);
  document.querySelector("#checkoutTotal").textContent = formatPrice(totals.total);
  renderAccountPanels();
}

function renderCartLine(item) {
  const product = getProduct(item.id);
  return `
    <div class="cart-line">
      ${renderMiniMedia(product)}
      <div>
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price)} / ${product.category}</p>
        <button class="remove-line" type="button" data-remove="${product.id}">Kaldır</button>
      </div>
      <div class="qty-control" aria-label="${product.name} adet">
        <button type="button" data-decrease="${product.id}" aria-label="Adedi azalt">-</button>
        <strong>${item.qty}</strong>
        <button type="button" data-increase="${product.id}" aria-label="Adedi artir">+</button>
      </div>
    </div>
  `;
}

function renderCheckoutLine(item) {
  const product = getProduct(item.id);
  return `
    <div class="checkout-line">
      ${renderMiniMedia(product)}
      <div>
        <h3>${product.name}</h3>
        <p>${item.qty} adet / ${formatPrice(product.price * item.qty)}</p>
      </div>
    </div>
  `;
}

function addToCart(id, qty = 1) {
  const product = getProduct(id);
  if (!product || product.stock <= 0) {
    showToast("Bu ürün için stok bulunmuyor.");
    return;
  }
  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, product.stock);
  } else {
    state.cart.push({ id, qty });
  }
  saveState();
  renderCart();
  showToast(`${product.name} sepete eklendi.`);
}

function changeQty(id, delta) {
  const item = state.cart.find((cartItem) => cartItem.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((cartItem) => cartItem.id !== id);
  }
  saveState();
  renderCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((cartItem) => cartItem.id !== id);
  saveState();
  renderCart();
}

function toggleWishlist(id) {
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
  } else {
    state.wishlist.add(id);
  }
  saveState();
  renderProducts();
  renderCart();
}

function openCart() {
  selectors.cartDrawer.classList.add("open");
  selectors.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  selectors.cartDrawer.classList.remove("open");
  selectors.cartDrawer.setAttribute("aria-hidden", "true");
}

function openQuickView(id) {
  const product = getProduct(id);
  if (!product) return;
  document.querySelector("#quickMedia").innerHTML = renderProductMedia(product, "quick");
  document.querySelector("#quickCategory").textContent = product.category;
  document.querySelector("#quickTitle").textContent = product.name;
  document.querySelector("#quickDescription").textContent = product.description;
  document.querySelector("#quickRating").innerHTML = `Puan ${product.rating}<span>${product.reviews} yorum</span>`;
  document.querySelector("#quickFeatures").innerHTML = renderQuickFeatures(product);
  document.querySelector("#quickPrice").textContent = formatPrice(product.price);
  document.querySelector("#quickOldPrice").textContent = product.oldPrice ? formatPrice(product.oldPrice) : "";
  document.querySelector("#quickColors").innerHTML = product.colors
    .map((color) => `<span class="color-swatch" style="background:${color}" aria-label="Renk seçeneği"></span>`)
    .join("");
  document.querySelector("#quickAdd").dataset.add = id;
  selectors.quickView.showModal();
}

function openCheckout() {
  if (!state.cart.length) {
    showToast("Ödeme için sepete en az bir ürün ekle.");
    openCart();
    return;
  }
  closeCart();
  renderCart();
  const checkoutForm = document.querySelector("#checkoutForm");
  if (checkoutForm) {
    if (state.session?.name) checkoutForm.elements.name.value ||= state.session.name;
    if (state.session?.email) checkoutForm.elements.email.value ||= state.session.email;
    checkoutForm.elements.city.value ||= "İstanbul";
    checkoutForm.elements.zipCode.value ||= "34000";
  }
  selectors.checkoutModal.showModal();
}

function closeCheckout() {
  selectors.checkoutModal.close();
}

function applyFilters() {
  selectors.priceValue.textContent = formatPrice(Number(selectors.priceRange.value));
  renderCategories();
  renderProducts();
}

function clearFilters() {
  state.category = "all";
  state.sort = "popular";
  state.maxPrice = 50000;
  state.search = "";
  state.fastOnly = false;
  state.discountOnly = false;
  selectors.categorySelect.value = "all";
  selectors.sortSelect.value = "popular";
  selectors.priceRange.value = "50000";
  selectors.searchInput.value = "";
  selectors.fastDelivery.checked = false;
  selectors.discountOnly.checked = false;
  applyFilters();
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  selectors.toast.textContent = message;
  selectors.toast.classList.add("show");
  toastTimer = setTimeout(() => selectors.toast.classList.remove("show"), 2400);
}

function setCheckoutLoading(isLoading) {
  const submitButton = document.querySelector('#checkoutForm button[type="submit"][value="confirm"]');
  if (!submitButton) return;
  submitButton.disabled = isLoading;
  submitButton.classList.toggle("loading", isLoading);
}

function buildCheckoutPayload(form) {
  const formData = new FormData(form);
  return {
    customer: {
      name: formData.get("name")?.toString().trim(),
      phone: formData.get("phone")?.toString().trim(),
      email: formData.get("email")?.toString().trim() || state.session?.email,
      address: formData.get("address")?.toString().trim(),
      city: formData.get("city")?.toString().trim() || "İstanbul",
      zipCode: formData.get("zipCode")?.toString().trim() || "34000",
    },
    delivery: formData.get("delivery")?.toString(),
    paymentMethod: formData.get("payment")?.toString() || "credit_card",
    coupon: state.coupon,
    items: state.cart.map((item) => ({
      id: item.id,
      qty: item.qty,
    })),
  };
}

function orderFromApi(apiOrder) {
  const createdAt = apiOrder.createdAt ? new Date(apiOrder.createdAt) : new Date();
  return {
    id: apiOrder.id,
    customer: apiOrder.customer?.name || "Misafir",
    email: apiOrder.customer?.email || "misafir@novamart.local",
    total: apiOrder.total,
    status: apiOrder.status,
    items: apiOrder.items,
    date: new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(createdAt),
  };
}

function clearCartAfterOrder() {
  state.cart.forEach((item) => {
    const product = getProduct(item.id);
    if (product) product.stock = Math.max(product.stock - item.qty, 0);
  });
  state.cart = [];
  state.coupon = "";
  selectors.couponInput.value = "";
  selectors.couponMessage.textContent = "";
  saveProducts();
  saveState();
  renderProducts();
  renderCart();
}

async function submitCheckout(form) {
  const payload = buildCheckoutPayload(form);

  if (window.location.protocol === "file:") {
    showToast("Gerçek ödeme için siteyi sunucu üzerinden açmalısın: npm start");
    return;
  }

  const isCreditCard = payload.paymentMethod === "credit_card";
  const endpoint = isCreditCard ? "/api/payments/iyzico/initialize" : "/api/orders";

  setCheckoutLoading(true);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok || !result.ok) {
      throw new Error(result.message || "Sipariş ödeme sistemine gönderilemedi.");
    }

    if (isCreditCard) {
      if (!result.paymentPageUrl) throw new Error("Ödeme sayfası adresi alınamadı.");
      showToast("Güvenli ödeme sayfasına yönlendiriliyorsun.");
      window.location.href = result.paymentPageUrl;
      return;
    }

    state.orders.unshift(orderFromApi(result.order));
    selectors.checkoutModal.close();
    clearCartAfterOrder();
    showToast(`Sipariş alındı: ${result.order.id}`);
  } catch (error) {
    showToast(error.message || "Ödeme başlatılamadı.");
  } finally {
    setCheckoutLoading(false);
  }
}

function openAccountArea() {
  if (!state.session) {
    selectors.authMessage.textContent = "";
    selectors.authModal.showModal();
    return;
  }

  renderAccountPanels();
  const panel = state.session.role === "admin" ? selectors.adminPanel : selectors.accountPanel;
  panel?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function loginWith(email, password) {
  const account = demoAccounts.find(
    (item) => item.email.toLocaleLowerCase("tr-TR") === email.toLocaleLowerCase("tr-TR") && item.password === password,
  );

  if (!account) {
    selectors.authMessage.textContent = "E-posta veya şifre hatalı. Demo hesap butonlarını kullanabilirsin.";
    return;
  }

  state.session = {
    role: account.role,
    name: account.name,
    email: account.email,
  };
  saveState();
  selectors.authModal.close();
  selectors.authForm.reset();
  renderAccountPanels();
  openAccountArea();
  showToast(account.role === "admin" ? "Admin paneli açıldı." : "Hesabına giriş yapıldı.");
}

function logout() {
  state.session = null;
  saveState();
  renderAccountPanels();
  showToast("Çıkış yapıldı.");
}

function renderAccountPanels() {
  const isAdmin = state.session?.role === "admin";
  const isCustomer = state.session?.role === "customer";

  selectors.accountButton.classList.toggle("active", Boolean(state.session));
  selectors.accountButton.setAttribute(
    "aria-label",
    state.session ? `${state.session.name} hesabını aç` : "Hesap girişi",
  );
  selectors.accountPanel.classList.toggle("hidden", !isCustomer);
  selectors.adminPanel.classList.toggle("hidden", !isAdmin);

  if (isCustomer) renderCustomerPanel();
  if (isAdmin) renderAdminPanel();
}

function renderCustomerPanel() {
  const customerOrders = state.orders.filter((order) => order.email === state.session.email);
  selectors.accountTitle.textContent = `Merhaba, ${state.session.name}`;
  selectors.accountStatus.textContent = "Aktif müşteri";
  selectors.accountEmail.textContent = state.session.email;
  selectors.accountWishlist.textContent = state.wishlist.size;
  selectors.accountOrderCount.textContent = customerOrders.length;

  selectors.customerOrders.innerHTML = customerOrders.length
    ? customerOrders.map(renderOrderCard).join("")
    : `<div class="empty-state">Bu hesapta henüz sipariş görünmüyor.</div>`;
}

function renderOrderCard(order) {
  return `
    <div class="order-card">
      <div>
        <strong>${order.id}</strong>
        <span>${order.date}</span>
      </div>
      <p>${order.items}</p>
      <div>
        <span>${order.status}</span>
        <strong>${formatPrice(order.total)}</strong>
      </div>
    </div>
  `;
}

function renderAdminPanel() {
  const revenue = state.orders.reduce((sum, order) => sum + order.total, 0);
  const lowStock = products.filter((product) => product.stock <= 10).length;

  selectors.adminMetrics.innerHTML = [
    ["Toplam ciro", formatPrice(revenue), "Demo siparişlerden"],
    ["Sipariş", state.orders.length, "Kayıtlı işlem"],
    ["Ürün", products.length, "Katalogda"],
    ["Düşük stok", lowStock, "10 adet ve altı"],
  ]
    .map(
      ([label, value, detail]) => `
        <div class="account-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <p>${detail}</p>
        </div>
      `,
    )
    .join("");

  selectors.adminProducts.innerHTML = `
    <div class="admin-row admin-row-head">
      <span>Ürün</span>
      <span>Medya</span>
      <span>Fiyat</span>
      <span>Stok</span>
      <span>Aksiyon</span>
    </div>
    ${products.map(renderAdminProductRow).join("")}
  `;

  selectors.adminOrders.innerHTML = state.orders.length
    ? `
      <div class="admin-row admin-row-head order-row">
        <span>Sipariş</span>
        <span>Müşteri</span>
        <span>Durum</span>
        <span>Toplam</span>
      </div>
      ${state.orders.map(renderAdminOrderRow).join("")}
    `
    : `<div class="empty-state">Henüz sipariş yok.</div>`;

  populateSettingsForm();
}

function renderAdminProductRow(product) {
  return `
    <div class="admin-row" data-admin-product="${product.id}">
      <div>
        <strong>${product.name}</strong>
        <span>${product.category}</span>
      </div>
      <div class="admin-media-cell">
        ${renderMiniMedia(product)}
        <input aria-label="${product.name} medya adresi" data-admin-media value="${escapeHtml(getEditableMediaValue(product))}" placeholder="Foto/video URL" />
        <input aria-label="${product.name} medya dosyası" data-admin-media-file type="file" accept="image/*,video/*" />
      </div>
      <input aria-label="${product.name} fiyat" data-admin-price value="${product.price}" type="number" min="1" />
      <input aria-label="${product.name} stok" data-admin-stock value="${product.stock}" type="number" min="0" />
      <div class="row-actions">
        <button class="secondary-button" type="button" data-save-product="${product.id}">Kaydet</button>
        <button class="link-button danger" type="button" data-delete-product="${product.id}">Sil</button>
      </div>
    </div>
  `;
}

function renderAdminOrderRow(order) {
  return `
    <div class="admin-row order-row">
      <div>
        <strong>${order.id}</strong>
        <span>${order.date}</span>
      </div>
      <span>${order.customer}</span>
      <span>${order.status}</span>
      <strong>${formatPrice(order.total)}</strong>
    </div>
  `;
}

async function saveAdminProduct(id) {
  const row = document.querySelector(`[data-admin-product="${id}"]`);
  const product = getProduct(id);
  if (!row || !product) return;

  const media = await resolveMediaInput(row.querySelector("[data-admin-media-file]"), row.querySelector("[data-admin-media]").value);
  const previous = {
    image: product.image,
    mediaType: product.mediaType,
    price: product.price,
    stock: product.stock,
  };
  product.price = Math.max(Number(row.querySelector("[data-admin-price]").value), 1);
  product.stock = Math.max(Number(row.querySelector("[data-admin-stock]").value), 0);
  if (media) {
    product.image = media.source;
    product.mediaType = media.type;
  }

  if (!saveProducts()) {
    product.image = previous.image;
    product.mediaType = previous.mediaType;
    product.price = previous.price;
    product.stock = previous.stock;
    renderAdminPanel();
    return;
  }
  applySiteSettings();
  renderLatestTicker();
  renderProducts();
  renderCart();
  renderAdminPanel();
  showToast("Ürün güncellendi.");
}

function deleteAdminProduct(id) {
  products = products.filter((product) => product.id !== id);
  state.cart = state.cart.filter((item) => item.id !== id);
  saveProducts();
  saveState();
  renderCategories();
  applySiteSettings();
  renderLatestTicker();
  renderProducts();
  renderCart();
  renderAdminPanel();
  showToast("Ürün katalogdan kaldırıldı.");
}

function resetProducts() {
  products = [...defaultProducts];
  localStorage.removeItem("novamart-products");
  renderCategories();
  siteSettings.dailyDealProductId = defaultSiteSettings.dailyDealProductId;
  saveSettings();
  applySiteSettings();
  renderLatestTicker();
  renderProducts();
  renderCart();
  renderAdminPanel();
  showToast("Demo ürünleri sıfırlandı.");
}

function readMediaFile(file) {
  const maxBytes = 4 * 1024 * 1024;
  const isSupported = file.type.startsWith("image/") || file.type.startsWith("video/");

  if (!isSupported) {
    showToast("Sadece fotoğraf veya video dosyası seçebilirsin.");
    return Promise.resolve(null);
  }

  if (file.size > maxBytes) {
    showToast("Dosya 4 MB üstünde. Büyük videolar için medya URL'si kullan.");
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      resolve({
        source: reader.result,
        type: inferMediaType(reader.result, file.type),
      });
    });
    reader.addEventListener("error", () => {
      showToast("Dosya okunamadı. Başka bir medya seç.");
      resolve(null);
    });
    reader.readAsDataURL(file);
  });
}

async function resolveMediaInput(fileInput, urlValue) {
  const file = fileInput?.files?.[0];
  if (file) return readMediaFile(file);

  const source = urlValue.trim();
  if (!source) return null;

  return {
    source,
    type: inferMediaType(source),
  };
}

async function createProductFromForm(form) {
  const formData = new FormData(form);
  const name = formData.get("name").toString().trim();
  const category = formData.get("category").toString().trim();
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const mediaUrl = formData.get("image").toString().trim();
  const description = formData.get("description").toString().trim();
  const media = await resolveMediaInput(form.elements.mediaFile, mediaUrl);

  if (!name || !category || !price || !description || !media) {
    showToast("Ürün bilgilerini ve fotoğraf/video bilgisini tamamla.");
    return;
  }

  const newProduct = {
    id: `p${Date.now()}`,
    name,
    category,
    price,
    oldPrice: 0,
    rating: 4.6,
    reviews: 0,
    stock,
    fast: true,
    tags: ["yeni"],
    colors: ["#0f766e", "#111827", "#f8fafc"],
    image: media.source,
    mediaType: media.type,
    description,
  };

  products.unshift(newProduct);
  if (!saveProducts()) {
    products = products.filter((product) => product.id !== newProduct.id);
    renderAdminPanel();
    return;
  }

  form.reset();
  renderCategories();
  populateSettingsForm();
  renderLatestTicker();
  renderProducts();
  renderAdminPanel();
  showToast("Yeni ürün eklendi.");
}

function createOrder(form) {
  const totals = calculateTotals();
  const formData = new FormData(form);
  const customerName = formData.get("name")?.toString().trim() || state.session?.name || "Misafir";
  const order = {
    id: `NM-${Math.floor(1000 + Math.random() * 9000)}`,
    customer: customerName,
    email: state.session?.email || "misafir@novamart.local",
    total: totals.total,
    status: "Hazırlanıyor",
    items: state.cart
      .map((item) => {
        const product = getProduct(item.id);
        return product ? `${product.name} x${item.qty}` : "";
      })
      .filter(Boolean)
      .join(", "),
    date: new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date()),
  };

  state.orders.unshift(order);
  state.cart.forEach((item) => {
    const product = getProduct(item.id);
    if (product) product.stock = Math.max(product.stock - item.qty, 0);
  });
  saveProducts();
  saveState();
  return totals;
}

function saveSettingsFromPanel(form) {
  siteSettings = settingsFromForm(form);
  saveSettings();
  applySiteSettings();
  renderCart();
  renderAdminPanel();
  showToast("Site ayarları kaydedildi.");
}

function resetSettings() {
  siteSettings = { ...defaultSiteSettings };
  localStorage.removeItem("novamart-settings");
  applySiteSettings();
  renderCart();
  renderAdminPanel();
  showToast("Site ayarları varsayılanlara döndü.");
}

function bindEvents() {
  selectors.accountButton.addEventListener("click", openAccountArea);

  document.querySelectorAll("[data-demo-login]").forEach((button) => {
    button.addEventListener("click", () => {
      const account = demoAccounts.find((item) => item.role === button.dataset.demoLogin);
      selectors.authForm.email.value = account.email;
      selectors.authForm.password.value = account.password;
      selectors.authMessage.textContent = `${account.name} bilgileri dolduruldu.`;
    });
  });

  selectors.authForm.addEventListener("submit", (event) => {
    if (event.submitter?.value !== "login") return;
    event.preventDefault();
    loginWith(selectors.authForm.email.value.trim(), selectors.authForm.password.value);
  });

  document.querySelector("#closeAuth").addEventListener("click", () => selectors.authModal.close());
  document.querySelector("#logoutButton").addEventListener("click", logout);
  document.querySelector("#adminLogoutButton").addEventListener("click", logout);

  selectors.settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveSettingsFromPanel(event.currentTarget);
  });

  document.querySelector("#resetSettingsButton").addEventListener("click", resetSettings);

  selectors.productForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await createProductFromForm(event.currentTarget);
  });

  selectors.adminProducts.addEventListener("click", async (event) => {
    const saveButton = event.target.closest("[data-save-product]");
    const deleteButton = event.target.closest("[data-delete-product]");
    if (saveButton) await saveAdminProduct(saveButton.dataset.saveProduct);
    if (deleteButton) deleteAdminProduct(deleteButton.dataset.deleteProduct);
  });

  document.querySelector("#resetProductsButton").addEventListener("click", resetProducts);

  selectors.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderProducts();
  });

  selectors.categorySelect.addEventListener("change", (event) => {
    state.category = event.target.value;
    applyFilters();
  });

  selectors.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderProducts();
  });

  selectors.priceRange.addEventListener("input", (event) => {
    state.maxPrice = Number(event.target.value);
    selectors.priceValue.textContent = formatPrice(state.maxPrice);
    renderProducts();
  });

  selectors.fastDelivery.addEventListener("change", (event) => {
    state.fastOnly = event.target.checked;
    renderProducts();
  });

  selectors.discountOnly.addEventListener("change", (event) => {
    state.discountOnly = event.target.checked;
    renderProducts();
  });

  selectors.clearFilters.addEventListener("click", clearFilters);

  selectors.categoryPills.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    selectors.categorySelect.value = state.category;
    applyFilters();
  });

  selectors.latestTicker.addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (!button) return;
    openQuickView(button.dataset.view);
  });

  document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.addEventListener("click", () => {
      state.category = link.dataset.navCategory;
      selectors.categorySelect.value = state.category;
      applyFilters();
    });
  });

  selectors.productGrid.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    const viewButton = event.target.closest("[data-view]");
    const favoriteButton = event.target.closest("[data-favorite]");
    const productCard = event.target.closest("[data-product-card]");
    if (addButton) {
      addToCart(addButton.dataset.add);
      return;
    }
    if (viewButton) {
      openQuickView(viewButton.dataset.view);
      return;
    }
    if (favoriteButton) {
      toggleWishlist(favoriteButton.dataset.favorite);
      return;
    }
    if (productCard) openQuickView(productCard.dataset.productCard);
  });

  document.querySelector("[data-add-featured]").addEventListener("click", (event) => {
    addToCart(event.currentTarget.dataset.addFeatured);
  });

  document.querySelector("#cartButton").addEventListener("click", openCart);
  document.querySelector("#closeCart").addEventListener("click", closeCart);
  selectors.cartDrawer.addEventListener("click", (event) => {
    if (event.target === selectors.cartDrawer) closeCart();
  });

  selectors.cartItems.addEventListener("click", (event) => {
    const increase = event.target.closest("[data-increase]");
    const decrease = event.target.closest("[data-decrease]");
    const remove = event.target.closest("[data-remove]");
    if (increase) changeQty(increase.dataset.increase, 1);
    if (decrease) changeQty(decrease.dataset.decrease, -1);
    if (remove) removeFromCart(remove.dataset.remove);
  });

  document.querySelector("#applyCoupon").addEventListener("click", () => {
    const code = selectors.couponInput.value.trim().toUpperCase();
    const activeCoupon = siteSettings.couponCode.trim().toUpperCase();
    if (code === activeCoupon) {
      state.coupon = code;
      selectors.couponMessage.textContent = `%${siteSettings.couponDiscount} indirim uygulandı.`;
    } else {
      state.coupon = "";
      selectors.couponMessage.textContent = `Kupon bulunamadı. Demo kodu: ${siteSettings.couponCode}`;
    }
    renderCart();
  });

  document.querySelectorAll("[data-open-checkout]").forEach((button) => button.addEventListener("click", openCheckout));
  document.querySelector("#closeCheckout").addEventListener("click", closeCheckout);
  document.querySelector("#cancelCheckout").addEventListener("click", closeCheckout);
  selectors.checkoutModal.addEventListener("click", (event) => {
    if (event.target === selectors.checkoutModal) closeCheckout();
  });
  selectors.authModal.addEventListener("click", (event) => {
    if (event.target === selectors.authModal) selectors.authModal.close();
  });

  document.querySelector("#closeQuickView").addEventListener("click", () => selectors.quickView.close());
  document.querySelector("#quickAdd").addEventListener("click", (event) => {
    addToCart(event.currentTarget.dataset.add);
    selectors.quickView.close();
    openCart();
  });

  document.querySelector("#wishlistButton").addEventListener("click", () => {
    if (!state.wishlist.size) {
      showToast("Favori listen henüz boş.");
      return;
    }
    state.category = "all";
    selectors.categorySelect.value = "all";
    state.search = "";
    selectors.searchInput.value = "";
    renderProducts();
    const firstFavorite = document.querySelector(`[data-favorite="${[...state.wishlist][0]}"]`);
    firstFavorite?.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast(`${state.wishlist.size} favori ürünün var.`);
  });

  document.querySelector("#dealsButton").addEventListener("click", () => {
    state.discountOnly = true;
    selectors.discountOnly.checked = true;
    renderProducts();
    document.querySelector("#resultTitle").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelector("#checkoutForm").addEventListener("submit", async (event) => {
    if (event.submitter?.value !== "confirm") return;
    event.preventDefault();
    await submitCheckout(event.currentTarget);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCart();
  });
}

function init() {
  renderCategories();
  applySiteSettings();
  renderLatestTicker();
  applyFilters();
  renderCart();
  renderAccountPanels();
  bindEvents();
}

init();
