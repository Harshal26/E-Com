/* =============================================
   Tinyexports — Core Application Logic
   Indian E-Commerce Marketplace Theme
   Cart, Products, Search, Filters, UI, Theme
   ============================================= */

// ---- State ----
let productsData = null;
let cart = JSON.parse(localStorage.getItem('Tinyexports_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('Tinyexports_wishlist')) || [];

const STORE_CONFIG = {
  freeShippingThreshold: 999,
  shippingFee: 99,
  codFee: 49,
  codMaxOrder: 2500,
  prepaidDiscountRate: 0.05,
  prepaidDiscountCap: 100,
  whatsappNumber: '919999999999'
};

// ---- Init ----
document.addEventListener('DOMContentLoaded', async () => {
  initThemeToggle();
  await loadProducts();
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initScrollTop();
  updateCartBadge();
  initNewsletter();
  initHeaderSearch();

  // Page-specific init
  const page = document.body.dataset.page;
  if (!page || page === 'home') {
    renderCategories();
    renderFeaturedProducts();
    renderDealProducts();
    initHeroCarousel();
    initDealTimer();
  }
  if (page === 'catalog') {
    initCatalogPage();
  }
  if (page === 'product-detail') {
    initProductDetail();
  }
  if (page === 'cart') {
    renderCart();
  }
  if (page === 'checkout') {
    initCheckout();
  }
});

// ========================================
//  THEME TOGGLE (Dark / Light)
// ========================================

function initThemeToggle() {
  const savedTheme = localStorage.getItem('Tinyexports_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('Tinyexports_theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  const icons = document.querySelectorAll('.theme-icon');
  icons.forEach(icon => {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  });
  const labels = document.querySelectorAll('.theme-toggle .action-label');
  labels.forEach(label => {
    label.textContent = theme === 'dark' ? 'Light' : 'Dark';
  });
}

// ========================================
//  HERO CAROUSEL
// ========================================

function initHeroCarousel() {
  const track = document.getElementById('heroTrack');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  if (!track || !dots.length) return;

  let currentSlide = 0;
  const totalSlides = dots.length;
  let autoPlayInterval;

  function goToSlide(index) {
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.slide));
      resetAutoPlay();
    });
  });

  // Swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
      resetAutoPlay();
    }
  }, { passive: true });

  startAutoPlay();
}

// ========================================
//  DEAL OF THE DAY TIMER
// ========================================

function initDealTimer() {
  const hoursEl = document.getElementById('dealHours');
  const minsEl = document.getElementById('dealMinutes');
  const secsEl = document.getElementById('dealSeconds');
  if (!hoursEl) return;

  // Set deal end to midnight today
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);

  function updateTimer() {
    const remaining = endOfDay - new Date();
    if (remaining <= 0) {
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((remaining % (1000 * 60)) / 1000);

    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// ---- Load Products Data ----
async function loadProducts() {
  const base = getBasePath();

  // Try fetch first (works when served via http://localhost)
  try {
    const res = await fetch(base + 'data/products.json');
    if (res.ok) {
      productsData = await res.json();
      return;
    }
  } catch (err) {
    // Expected when opening HTML files directly (file://) — use fallback below
  }

  // Fallback: products.js loaded before app.js (works without a server)
  if (window.Tinyexports_PRODUCTS) {
    productsData = window.Tinyexports_PRODUCTS;
    return;
  }

  console.error('Failed to load products — start the local server or include data/products.js');
  productsData = { products: [], categories: [] };
}

function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/pages/') || path.includes('/admin/') || path.includes('/tools/')) {
    return '../';
  }
  return '';
}

// ---- Header Scroll Effect ----
function initHeader() {
  // Header is now always styled (sticky), no scroll-based background change needed
  // The header has its own dark background permanently
}

// ---- Mobile Menu ----
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ---- Header Search ----
function initHeaderSearch() {
  const input = document.getElementById('headerSearchInput');
  const btn = document.getElementById('headerSearchBtn');
  if (!input) return;

  function doSearch() {
    const q = input.value.trim();
    if (q) {
      const base = getBasePath();
      window.location.href = base + 'products.html?q=' + encodeURIComponent(q);
    }
  }

  if (btn) btn.addEventListener('click', doSearch);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') doSearch();
  });
}

// ---- Scroll Reveal ----
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ---- Scroll to Top ----
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- Newsletter ----
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('🎉 Welcome! Your ₹100 discount code has been sent to your email.', 'success');
    form.reset();
  });
}

// ========================================
//  CART MANAGEMENT
// ========================================

function addToCart(productId, qty = 1) {
  const product = productsData.products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      qty: qty
    });
  }

  saveCart();
  updateCartBadge();
  showToast(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
}

function updateCartQty(productId, newQty) {
  if (newQty < 1) {
    removeFromCart(productId);
    return;
  }
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty = newQty;
    saveCart();
    updateCartBadge();
    renderCart();
  }
}

function saveCart() {
  localStorage.setItem('Tinyexports_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getCartOriginalTotal() {
  return cart.reduce((sum, item) => sum + (item.originalPrice * item.qty), 0);
}

function getPaymentMethodLabel(method) {
  const labels = {
    upi: 'UPI prepaid',
    card: 'Card prepaid',
    netbanking: 'Net banking prepaid',
    cod: 'Cash on Delivery'
  };
  return labels[method] || 'Prepaid';
}

function isPrepaidMethod(method) {
  return method !== 'cod';
}

function getOrderCharges(paymentMethod = 'upi') {
  const subtotal = getCartTotal();
  const shipping = subtotal >= STORE_CONFIG.freeShippingThreshold || subtotal === 0 ? 0 : STORE_CONFIG.shippingFee;
  const codFee = paymentMethod === 'cod' ? STORE_CONFIG.codFee : 0;
  const prepaidDiscount = isPrepaidMethod(paymentMethod) && subtotal > 0
    ? Math.min(Math.round(subtotal * STORE_CONFIG.prepaidDiscountRate), STORE_CONFIG.prepaidDiscountCap)
    : 0;
  return {
    subtotal,
    shipping,
    codFee,
    prepaidDiscount,
    total: Math.max(subtotal + shipping + codFee - prepaidDiscount, 0)
  };
}

// ========================================
//  WISHLIST
// ========================================

function toggleWishlist(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'success');
  } else {
    wishlist.push(productId);
    showToast('Added to wishlist ♥', 'success');
  }
  localStorage.setItem('Tinyexports_wishlist', JSON.stringify(wishlist));
  
  document.querySelectorAll(`.product-card-wishlist[data-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle('active', wishlist.includes(productId));
    btn.innerHTML = wishlist.includes(productId) ? '♥' : '♡';
  });
}

// ========================================
//  RENDER: Categories
// ========================================

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid || !productsData) return;

  grid.innerHTML = productsData.categories.map(cat => `
    <a href="products.html?cat=${cat.id}" class="category-card reveal">
      <span class="category-icon">${cat.icon}</span>
      <h4 class="category-name">${cat.name}</h4>
      <span class="category-count">${cat.count} Products</span>
    </a>
  `).join('');

  initScrollReveal();
}

// ========================================
//  RENDER: Featured Products
// ========================================

function renderFeaturedProducts() {
  const grid = document.getElementById('featuredGrid');
  if (!grid || !productsData) return;

  const featured = productsData.products.filter(p => p.featured);
  grid.innerHTML = featured.map(p => createProductCard(p)).join('');
  initScrollReveal();
}

// ========================================
//  RENDER: Deal Products
// ========================================

function renderDealProducts() {
  const grid = document.getElementById('dealGrid');
  if (!grid || !productsData) return;

  // Show products with highest discount as deals
  const deals = [...productsData.products]
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 6);
  
  grid.innerHTML = deals.map(p => createProductCard(p)).join('');
  initScrollReveal();
}

// ========================================
//  RENDER: Product Card (Reusable)
// ========================================

function createProductCard(product) {
  const isWished = wishlist.includes(product.id);
  const base = getBasePath();

  let badgeClass = 'badge-eco';
  if (product.badge === 'new') badgeClass = 'badge-new';
  if (product.badge === 'sale') badgeClass = 'badge-sale';

  // Star rating as Flipkart-style badge
  const ratingBadge = product.reviewCount > 0 
    ? `<span class="rating-badge">${product.rating} <span class="star">★</span></span>` 
    : '';

  return `
    <div class="product-card reveal" data-id="${product.id}">
      <div class="product-card-image">
        <img src="${base}${product.image}" alt="${product.name}" loading="lazy"
             onerror="this.style.display='none'; this.parentElement.innerHTML += '<div style=&quot;width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem;background:var(--bg-secondary);&quot;>🌿</div>';">
        <span class="product-card-badge ${badgeClass}">${product.badgeText}</span>
        <button class="product-card-wishlist ${isWished ? 'active' : ''}" data-id="${product.id}" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
          ${isWished ? '♥' : '♡'}
        </button>
        <button class="product-card-quick-add" onclick="event.stopPropagation(); addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
      <div class="product-card-body" onclick="goToProduct('${product.slug}')">
        <div class="product-card-category">${getCategoryName(product.category)}</div>
        <h4 class="product-card-title">${product.name}</h4>
        <div class="product-card-rating">
          ${ratingBadge}
          <span class="rating-count" ${product.reviewCount === 0 ? 'style="margin-left:0;"' : ''}>
            ${product.reviewCount > 0 ? `(${product.reviewCount.toLocaleString('en-IN')})` : 'Be the first to review'}
          </span>
        </div>
        <div class="product-card-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          <span class="price-original">${formatPrice(product.originalPrice)}</span>
          <span class="price-discount">${product.discount}% off</span>
        </div>
      </div>
    </div>
  `;
}

function getCategoryName(catId) {
  if (!productsData) return catId;
  const cat = productsData.categories.find(c => c.id === catId);
  return cat ? cat.name : catId;
}

function goToProduct(slug) {
  const base = getBasePath();
  window.location.href = base + 'product-detail.html?slug=' + slug;
}

// ========================================
//  CATALOG PAGE
// ========================================

function initCatalogPage() {
  const params = new URLSearchParams(window.location.search);
  const activeCat = params.get('cat') || 'all';
  const searchQuery = params.get('q') || '';

  renderCatalogFilters(activeCat);
  renderCatalogProducts(activeCat, searchQuery);
  initCatalogSort();
  initCatalogSearch(searchQuery);

  // Highlight active category in category bar
  document.querySelectorAll('.category-bar-link').forEach(link => {
    const href = link.getAttribute('href');
    if (activeCat === 'all' && href === 'products.html') {
      link.classList.add('active');
    } else if (href && href.includes(`cat=${activeCat}`)) {
      link.classList.add('active');
    } else if (activeCat !== 'all') {
      link.classList.remove('active');
    }
  });
}

function renderCatalogFilters(activeCat) {
  const sidebar = document.getElementById('filtersSidebar');
  if (!sidebar || !productsData) return;

  const cats = productsData.categories;
  sidebar.innerHTML = `
    <div class="filter-group">
      <h4 class="filter-title">Categories</h4>
      <label class="filter-option">
        <input type="checkbox" value="all" ${activeCat === 'all' ? 'checked' : ''} onchange="filterByCategory(this)"> All Products
      </label>
      ${cats.map(cat => `
        <label class="filter-option">
          <input type="checkbox" value="${cat.id}" ${activeCat === cat.id ? 'checked' : ''} onchange="filterByCategory(this)"> ${cat.icon} ${cat.name}
        </label>
      `).join('')}
    </div>
    <div class="filter-group">
      <h4 class="filter-title">Price Range</h4>
      <div class="price-range">
        <input type="range" min="0" max="5000" value="5000" id="priceRange" oninput="filterByPrice(this.value)">
        <div class="price-range-labels">
          <span>${formatPrice(0)}</span>
          <span id="priceLabel">${formatPrice(5000)}</span>
        </div>
      </div>
    </div>
    <div class="filter-group">
      <h4 class="filter-title">Availability</h4>
      <label class="filter-option">
        <input type="checkbox" checked> In Stock
      </label>
    </div>
  `;
}

function filterByCategory(checkbox) {
  const value = checkbox.value;
  const sidebar = document.getElementById('filtersSidebar');
  if (value === 'all') {
    sidebar.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      if (cb.value !== 'all' && cb.closest('.filter-group')?.querySelector('.filter-title')?.textContent === 'Categories') {
        cb.checked = false;
      }
    });
  } else {
    const allBox = sidebar.querySelector('input[value="all"]');
    if (allBox) allBox.checked = false;
  }

  const checked = Array.from(sidebar.querySelectorAll('.filter-group:first-child input:checked'))
    .map(cb => cb.value);

  const cat = checked.includes('all') || checked.length === 0 ? 'all' : checked[0];
  const searchInput = document.getElementById('catalogSearch');
  const q = searchInput ? searchInput.value : '';
  renderCatalogProducts(cat, q);
}

function filterByPrice(val) {
  document.getElementById('priceLabel').textContent = formatPrice(parseInt(val));
  const searchInput = document.getElementById('catalogSearch');
  const q = searchInput ? searchInput.value : '';
  renderCatalogProducts('all', q, parseInt(val));
}

function renderCatalogProducts(category = 'all', search = '', maxPrice = 99999) {
  const grid = document.getElementById('catalogGrid');
  const countEl = document.getElementById('resultsCount');
  if (!grid || !productsData) return;

  let products = productsData.products;

  if (category !== 'all') {
    products = products.filter(p => p.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  products = products.filter(p => p.price <= maxPrice);

  // Sort
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    const sortVal = sortSelect.value;
    if (sortVal === 'price-low') products.sort((a, b) => a.price - b.price);
    if (sortVal === 'price-high') products.sort((a, b) => b.price - a.price);
    if (sortVal === 'rating') products.sort((a, b) => b.rating - a.rating);
    if (sortVal === 'newest') products.sort((a, b) => b.id - a.id);
  }

  if (countEl) countEl.textContent = `${products.length} product${products.length !== 1 ? 's' : ''} found`;

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1;">
        <div class="empty-state-icon">🔍</div>
        <h2>No products found</h2>
        <p>Try adjusting your filters or search terms.</p>
        <button class="btn btn-primary" onclick="window.location.href='products.html'">View All Products</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = products.map(p => createProductCard(p)).join('');
  initScrollReveal();
}

function initCatalogSort() {
  const sortSelect = document.getElementById('sortSelect');
  if (!sortSelect) return;
  sortSelect.addEventListener('change', () => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat') || 'all';
    const q = params.get('q') || '';
    renderCatalogProducts(cat, q);
  });
}

function initCatalogSearch(initialQuery) {
  const input = document.getElementById('catalogSearch');
  if (!input) return;
  input.value = initialQuery;

  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('cat') || 'all';
      renderCatalogProducts(cat, input.value);
    }, 300);
  });
}

// ========================================
//  PRODUCT DETAIL PAGE
// ========================================

function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  if (!slug || !productsData) return;

  const product = productsData.products.find(p => p.slug === slug);
  if (!product) {
    document.getElementById('productDetailContent').innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-state-icon">😕</div>
        <h2>Product not found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <a href="products.html" class="btn btn-primary">Browse Products</a>
      </div>
    `;
    return;
  }

  document.title = `${product.name} — Tinyexports`;

  document.getElementById('productDetailContent').innerHTML = `
    <div class="product-gallery">
      <div class="product-gallery-main">
        <img src="${getBasePath()}${product.image}" alt="${product.name}" id="mainProductImage"
             onerror="this.style.display='none'; this.parentElement.innerHTML += '<div style=&quot;width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:6rem;background:var(--bg-secondary);&quot;>🌿</div>';">
      </div>
    </div>
    <div class="product-info">
      <nav class="breadcrumb">
        <a href="index.html">Home</a>
        <span class="separator">›</span>
        <a href="products.html">Shop</a>
        <span class="separator">›</span>
        <a href="products.html?cat=${product.category}">${getCategoryName(product.category)}</a>
        <span class="separator">›</span>
        <span>${product.name}</span>
      </nav>
      <h1>${product.name}</h1>
      <div class="product-meta">
        <div class="product-card-rating">
          ${product.reviewCount > 0 ? `
            <span class="rating-badge">${product.rating} <span class="star">★</span></span>
            <span class="rating-count">${product.rating} (${product.reviewCount.toLocaleString('en-IN')} reviews)</span>
          ` : `
            <span class="rating-count" style="margin-left:0;">Be the first to review</span>
          `}
        </div>
        <span style="color:var(--color-success); font-size: var(--text-sm); font-weight:600;">● In Stock</span>
      </div>
      <div class="product-price-large">
        <span class="price-current">${formatPrice(product.price)}</span>
        <span class="price-original">${formatPrice(product.originalPrice)}</span>
        <span class="price-discount">${product.discount}% off</span>
      </div>
      <p class="product-description">${product.description}</p>
      <ul class="product-features">
        ${product.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <div style="display:flex; gap:1.5rem; margin-bottom: 1.5rem; align-items:center; flex-wrap:wrap;">
        <span style="color:var(--text-secondary); font-size:var(--text-sm);">Material: <strong style="color:var(--text-primary)">${product.material}</strong></span>
        <span style="color:var(--text-secondary); font-size:var(--text-sm);">Weight: <strong style="color:var(--text-primary)">${product.weight}</strong></span>
      </div>
      <div class="product-actions">
        <button class="btn btn-cart btn-lg" onclick="addToCart(${product.id})" style="flex:1;">🛒 Add to Cart</button>
        <button class="btn btn-buy btn-lg" onclick="addToCart(${product.id}); window.location.href='checkout.html';" style="flex:1;">⚡ Buy Now</button>
      </div>
      <div class="product-trust">
        <div class="trust-item">
          <span class="trust-icon">🇮🇳</span>
          <span>Made in India</span>
        </div>
        <div class="trust-item">
          <span class="trust-icon">✅</span>
          <span>Quality Checked</span>
        </div>
        <div class="trust-item">
          <span class="trust-icon">💳</span>
          <span>COD Available</span>
        </div>
        <div class="trust-item">
          <span class="trust-icon">💬</span>
          <span>WhatsApp Support</span>
        </div>
      </div>
    </div>
  `;

  renderRelatedProducts(product);
}

function renderRelatedProducts(product) {
  const grid = document.getElementById('relatedGrid');
  if (!grid || !productsData) return;

  const related = productsData.products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  if (related.length === 0) {
    document.getElementById('relatedSection').style.display = 'none';
    return;
  }

  grid.innerHTML = related.map(p => createProductCard(p)).join('');
  initScrollReveal();
}

// ========================================
//  CART PAGE
// ========================================

function renderCart() {
  const cartContainer = document.getElementById('cartItemsContainer');
  const summaryContainer = document.getElementById('cartSummary');
  const emptyState = document.getElementById('cartEmpty');
  const cartContent = document.getElementById('cartContent');

  if (!cartContainer) return;

  if (cart.length === 0) {
    if (cartContent) cartContent.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (cartContent) cartContent.style.display = 'grid';
  if (emptyState) emptyState.style.display = 'none';

  cartContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${getBasePath()}${item.image}" alt="${item.name}"
             onerror="this.style.display='none'; this.parentElement.innerHTML += '<div style=&quot;width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:1rem;background:var(--bg-secondary);&quot;>🌿</div>';">
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <span class="cart-item-category">${item.category}</span>
      </div>
      <div class="quantity-control">
        <button onclick="updateCartQty(${item.id}, ${item.qty - 1})">−</button>
        <span>${item.qty}</span>
        <button onclick="updateCartQty(${item.id}, ${item.qty + 1})">+</button>
      </div>
      <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      <button class="cart-remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove">✕</button>
    </div>
  `).join('');

  if (summaryContainer) {
    const subtotal = getCartTotal();
    const originalTotal = getCartOriginalTotal();
    const savings = originalTotal - subtotal;
    const charges = getOrderCharges('upi');

    summaryContainer.innerHTML = `
      <h3>Price Details</h3>
      <div class="summary-row">
        <span>Price (${cart.reduce((s, i) => s + i.qty, 0)} items)</span>
        <span>${formatPrice(originalTotal)}</span>
      </div>
      <div class="summary-row">
        <span>Discount</span>
        <span class="savings">−${formatPrice(savings)}</span>
      </div>
      <div class="summary-row">
        <span>Delivery Charges</span>
        <span>${charges.shipping === 0 ? '<span style="color:var(--text-discount);font-weight:600;">FREE</span>' : formatPrice(charges.shipping)}</span>
      </div>
      <div class="summary-row">
        <span>Prepaid Discount</span>
        <span class="savings">−${formatPrice(charges.prepaidDiscount)}</span>
      </div>
      <div class="summary-row total">
        <span>Total Amount</span>
        <span>${formatPrice(charges.total)}</span>
      </div>
      <div class="summary-note">You will save ${formatPrice(savings + charges.prepaidDiscount)} on this order 🎉</div>
      <a href="checkout.html" class="btn btn-buy btn-lg" style="width:100%; margin-top:var(--space-lg);">Place Order</a>
      <a href="products.html" class="btn btn-ghost" style="width:100%; margin-top:var(--space-sm); text-align:center;">Continue Shopping</a>
    `;
  }
}

// ========================================
//  CHECKOUT PAGE
// ========================================

function initCheckout() {
  renderCheckoutSummary();
  const form = document.getElementById('checkoutForm');
  if (!form) return;

  document.querySelectorAll('input[name="payment"]').forEach(input => {
    input.addEventListener('change', () => renderCheckoutSummary(input.value));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      showToast('Your cart is empty.', 'error');
      return;
    }

    const formData = new FormData(form);
    const paymentMethod = formData.get('payment') || 'upi';
    const charges = getOrderCharges(paymentMethod);
    const phone = document.getElementById('phone')?.value.trim() || '';
    const pincode = document.getElementById('pincode')?.value.trim() || '';

    if (paymentMethod === 'cod' && charges.subtotal > STORE_CONFIG.codMaxOrder) {
      showToast(`COD is capped at ${formatPrice(STORE_CONFIG.codMaxOrder)} during launch. Please choose UPI/card.`, 'error');
      return;
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
      showToast('Enter a valid 6 digit Indian pincode.', 'error');
      return;
    }

    const orderId = 'EV' + Date.now().toString(36).toUpperCase();
    const order = {
      id: orderId,
      date: new Date().toISOString(),
      customer: {
        firstName: document.getElementById('firstName')?.value.trim() || '',
        lastName: document.getElementById('lastName')?.value.trim() || '',
        email: document.getElementById('email')?.value.trim() || '',
        phone,
        address: document.getElementById('address')?.value.trim() || '',
        city: document.getElementById('city')?.value.trim() || '',
        state: document.getElementById('state')?.value || '',
        pincode
      },
      paymentMethod,
      paymentLabel: getPaymentMethodLabel(paymentMethod),
      charges,
      items: cart.map(item => ({ ...item })),
      status: paymentMethod === 'cod' ? 'COD Confirmation Needed' : 'Payment Link Pending'
    };

    const savedOrders = JSON.parse(localStorage.getItem('Tinyexports_orders') || '[]');
    savedOrders.unshift(order);
    localStorage.setItem('Tinyexports_orders', JSON.stringify(savedOrders));

    showToast(`Order ${orderId} placed successfully! 🎉`, 'success');
    cart = [];
    saveCart();
    updateCartBadge();

    document.getElementById('checkoutContent').innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-state-icon">✅</div>
        <h2>Order Placed Successfully!</h2>
        <p>Your order <strong>${orderId}</strong> has been placed. ${paymentMethod === 'cod' ? 'We will confirm the COD order on WhatsApp before dispatch.' : 'Payment link will be sent shortly.'}</p>
        <p style="color:var(--text-secondary);">Amount: <strong>${formatPrice(charges.total)}</strong> · ${getPaymentMethodLabel(paymentMethod)}</p>
        <div style="display:flex; gap:1rem; justify-content:center; margin-top:2rem; flex-wrap:wrap;">
          <a href="admin/orders.html" class="btn btn-secondary btn-lg">View Demo Order</a>
          <a href="index.html" class="btn btn-primary btn-lg">Continue Shopping</a>
        </div>
      </div>
    `;
  });
}

function renderCheckoutSummary(paymentMethod) {
  const container = document.getElementById('checkoutSummary');
  if (!container) return;

  const selectedPayment = paymentMethod || document.querySelector('input[name="payment"]:checked')?.value || 'upi';
  const charges = getOrderCharges(selectedPayment);

  container.innerHTML = `
    <h3>Price Details</h3>
    ${cart.map(item => `
      <div style="display:flex; gap:0.75rem; align-items:center; padding:0.6rem 0; border-bottom:1px solid var(--border-light);">
        <div style="width:48px;height:48px;border-radius:var(--radius-sm);overflow:hidden;background:var(--bg-secondary);flex-shrink:0;display:flex;align-items:center;justify-content:center;">
          <img src="${getBasePath()}${item.image}" alt="" style="width:100%;height:100%;object-fit:cover;" onerror="this.outerHTML='🌿'">
        </div>
        <div style="flex:1;">
          <div style="font-size:var(--text-sm);font-weight:500;">${item.name}</div>
          <div style="font-size:var(--text-xs);color:var(--text-muted);">Qty: ${item.qty}</div>
        </div>
        <div style="font-weight:600;">${formatPrice(item.price * item.qty)}</div>
      </div>
    `).join('')}
    <div class="summary-row" style="margin-top:var(--space-md);">
      <span>Subtotal</span>
      <span>${formatPrice(charges.subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>Delivery</span>
      <span>${charges.shipping === 0 ? '<span style="color:var(--text-discount);font-weight:600;">FREE</span>' : formatPrice(charges.shipping)}</span>
    </div>
    ${charges.prepaidDiscount > 0 ? `
      <div class="summary-row">
        <span>Prepaid Discount</span>
        <span class="savings">−${formatPrice(charges.prepaidDiscount)}</span>
      </div>
    ` : ''}
    ${charges.codFee > 0 ? `
      <div class="summary-row">
        <span>COD Handling</span>
        <span>${formatPrice(charges.codFee)}</span>
      </div>
    ` : ''}
    <div class="summary-row">
      <span>Payment</span>
      <span>${getPaymentMethodLabel(selectedPayment)}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span>${formatPrice(charges.total)}</span>
    </div>
    <div class="summary-note">${selectedPayment === 'cod'
      ? `COD is capped at ${formatPrice(STORE_CONFIG.codMaxOrder)} during pilot. Will be confirmed on WhatsApp.`
      : '💡 Prepaid orders get an extra discount and faster dispatch!'}</div>
  `;
}

// ========================================
//  TOAST NOTIFICATIONS
// ========================================

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ========================================
//  UTILITY: Format Currency
// ========================================

function formatPrice(amount) {
  return '₹' + Math.round(amount || 0).toLocaleString('en-IN');
}
