// ==================== NEWS DATA ====================
// ДОДАНО: час до кожної новини
const newsData = [
  {
    id: 1,
    date: "2026-05-01",
    time: "10:00",
    title: "Відкриття магазину",
    status: "very-important",
    statusLabel: "Дуже важливо",
    body: "1 травня - флагманський магазин у Чернівцях. Знижки до -40%!"
  },
  {
    id: 2,
    date: "2025-04-20",
    time: "14:30",
    title: "Весняна.колекція 2026",
    status: "important",
    statusLabel: "Важливо",
    body: "120+ виробів в магазинах"
  },
  {
    id: 3,
    date: "2026-04-10",
    time: "09:15",
    title: "Безкоштовна.доставка",
    status: "important",
    statusLabel: "Важливо",
    body: "На замовлення від 500₴."
  },
  {
    id: 4,
    date: "2026-03-15",
    time: "18:00",
    title: "Оновлення.лояльності",
    status: "normal",
    statusLabel: "Звичайна",
    body: "5% кешбеку с пoкупки"
  },
  {
    id: 5,
    date: "2026-03-01",
    time: "11:45",
    title: "Нові черевики",
    status: "normal",
    statusLabel: "Звичайна",
    body: "50+ моделей, розміри 35-47"
  }
];

// ==================== PRODUCTS DATA ====================
const productsData = [
  {
    id: 1,
    name: "Худі Oversize",
    category: "Худі",
    price: 890,
    oldPrice: 1200,
    discount: 26,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Худі.avif",
    desc: "М'яке худі вільного крою"
  },
  {
    id: 2,
    name: "Джинси Slim",
    category: "Джинси",
    price: 1290,
    oldPrice: 1590,
    discount: 19,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Джинси слім.jpeg",
    desc: "Slim fit з еластичного деніму"
  },
  {
    id: 3,
    name: "Куртка Windbreaker",
    category: "Куртки",
    price: 2100,
    oldPrice: 2800,
    discount: 25,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Куртка.jpeg",
    desc: "Легка вітронепробивна"
  },
  {
    id: 4,
    name: "Футболка Basic",
    category: "Футболки",
    price: 390,
    oldPrice: 490,
    discount: 20,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/футболка.avif",
    desc: "Базова 100% бавовна"
  },
  {
    id: 5,
    name: "Светр Cable",
    category: "Светри",
    price: 1450,
    oldPrice: 1800,
    discount: 19,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Светр.avif",
    desc: "Теплий світр"
  },
  {
    id: 6,
    name: "Шорти Cargo",
    category: "Шорти",
    price: 650,
    oldPrice: 850,
    discount: 24,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Шорти.jpeg",
    desc: "Шорти карго"
  },
  {
    id: 7,
    name: "Пальто Overcoat",
    category: "Куртки",
    price: 3200,
    oldPrice: 4200,
    discount: 24,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Пальто.jpg",
    desc: "Елегантне пальто"
  },
  {
    id: 8,
    name: "Джинси Wide",
    category: "Джинси",
    price: 1390,
    oldPrice: 1700,
    discount: 18,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Ждинси 2.jpeg",
    desc: "Широкого крою"
  },
  {
    id: 9,
    name: "Худі Zip-Up",
    category: "Худі",
    price: 950,
    oldPrice: 1300,
    discount: 27,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Худі оверсайз.avif",
    desc: "На блискавці"
  },
  {
    id: 10,
    name: "Футболка Print",
    category: "Футболки",
    price: 450,
    oldPrice: 580,
    discount: 22,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Футболка 2.jpg",
    desc: "З принтом"
  },
  {
    id: 11,
    name: "Куртка Puffer",
    category: "Куртки",
    price: 2650,
    oldPrice: 3300,
    discount: 20,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Куртка.jpeg",
    desc: "Пуховик теплий"
  },
  {
    id: 12,
    name: "Светр Turtleneck",
    category: "Светри",
    price: 1100,
    oldPrice: 1400,
    discount: 21,
    img: "C:/Users/Адмін/Desktop/Лабка 2/photo/Светр.avif",
    desc: "З високим горлом"
  }
];

// ==================== GALLERY DATA ====================
const galleryData = [
  { title: "Весняний образ", desc: " Чоловіче пальто+светр+чорні джинси" },
  { title: "Повсякденний", desc: "Худі+шорти+кросівки" },
  { title: "Street style", desc: "Джинси+футболка+вітровка" },
  { title: "Осінній", desc: "Світр+джинси+черевики" },
  { title: "Літній лук", desc: "Шорти+футболка" },
  { title: "Вечірній", desc: "Елегантне поєднання" }
];

// ==================== GLOBAL VARIABLES ====================
let cart = [];
let currentCategory = "Усі";
let visibleCount = 3;
let adShown = false;
let formActive = false;
let filterActive = false;
let currentSlide = 0;
// ДОДАНО ДЛЯ ЛАБ 3:
let newsVisibleCount = 3;
let myChart = null;
let currentChartType = 'pie';

// ==================== CAROUSEL ====================
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("carouselDots");
let autoSlideInterval;

function initCarousel() {
  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  });
  startAutoSlide();
}

function goToSlide(i) {
  slides[currentSlide].classList.remove("active");
  document.querySelectorAll(".dot")[currentSlide].classList.remove("active");
  currentSlide = (i + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  document.querySelectorAll(".dot")[currentSlide].classList.add("active");
}

function moveSlide(d) {
  clearInterval(autoSlideInterval);
  goToSlide(currentSlide + d);
  startAutoSlide();
}

function startAutoSlide() {
  autoSlideInterval = setInterval(() => goToSlide(currentSlide + 1), 4000);
}

// ==================== NEWS SECTION ====================
function initNews() {
  const newsList = document.getElementById("newsList");
  newsList.innerHTML = ""; // Очистка
  
  // ДОДАНО: Сортування хронологічно дата+час (Лаб 3)
  const sortedNews = [...newsData].sort((a, b) => {
    let dateA = new Date(`${a.date}T${a.time || '00:00'}`);
    let dateB = new Date(`${b.date}T${b.time || '00:00'}`);
    return dateB - dateA;
  });

  sortedNews.slice(0, newsVisibleCount).forEach((item, i) => {
    const newsItem = document.createElement("div");
    newsItem.className = `news-item ${item.status}`;
    
    // ДОДАНО: Важливі новини виділяти жирним
    const fontWeight = (item.status === "very-important" || item.status === "important") ? "bold" : "normal";

    newsItem.innerHTML = `
      <div class="news-item-date">${formatDate(item.date)} ${item.time || ""}</div>
      <div class="news-item-title" style="font-weight: ${fontWeight};">${item.title}</div>
    `;
    newsItem.onclick = () => showNews(item, newsItem);

    if (i === 0) {
      newsItem.classList.add("active");
      showNews(item, newsItem);
    }
    newsList.appendChild(newsItem);
  });

  // ДОДАНО: Кнопка Більше новин (Лаб 3)
  if (newsVisibleCount < sortedNews.length) {
    const moreBtn = document.createElement("button");
    moreBtn.className = "btn-outline full-w";
    moreBtn.style.marginTop = "10px";
    moreBtn.innerText = "Більше новин";
    moreBtn.onclick = () => {
      newsVisibleCount += 2;
      initNews();
    };
    newsList.appendChild(moreBtn);
  }
}

function showNews(item, el) {
  document.querySelectorAll(".news-item").forEach(i => i.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("newsDetail").innerHTML = `
    <h3>${item.title}</h3>
    <p class="news-meta" style="color:var(--accent); font-size:13px; font-weight:bold; margin-bottom:10px;">
      ${formatDate(item.date)} о ${item.time || ""}
    </p>
    <p class="body-text">${item.body}</p>
  `;
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split("-");
  return `${d}.${m}.${y}`;
}

// ==================== CATALOG & FILTERS ====================
function initCatalog() {
  const categories = ["Усі", ...new Set(productsData.map(x => x.category))];
  const tagsContainer = document.getElementById("filterTags");

  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter-tag" + (cat === "Усі" ? " active" : "");
    btn.textContent = cat;
    btn.onclick = () => {
      currentCategory = cat;
      document.querySelectorAll(".filter-tag").forEach(x => x.classList.remove("active"));
      btn.classList.add("active");
      visibleCount = 6;
      applyFilters();
    };
    tagsContainer.appendChild(btn);
  });
  applyFilters();
}

function applyFilters() {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const sortValue = document.getElementById("sortSelect").value;
  const minPrice = parseFloat(document.getElementById("minPrice").value) || 0;
  const maxPrice = parseFloat(document.getElementById("maxPrice").value) || Infinity;

  let filtered = productsData.filter(
    x =>
      (currentCategory === "Усі" || x.category === currentCategory) &&
      (x.name.toLowerCase().includes(searchValue) ||
        x.desc.toLowerCase().includes(searchValue)) &&
      x.price >= minPrice &&
      x.price <= maxPrice
  );

  if (sortValue === "name")
    filtered.sort((a, b) => a.name.localeCompare(b.name, "uk"));
  if (sortValue === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortValue === "price-desc") filtered.sort((a, b) => b.price - a.price);

  renderProducts(filtered);
  
  // Оновлення графіків після застосування фільтрів
  updateChart(filtered);
}

function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  const btn = document.getElementById("loadMoreBtn");

  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `<p class="no-results">Нічого не знайдено</p>`;
    btn.classList.add("hidden");
    return;
  }

  list.slice(0, visibleCount).forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${product.img}" alt=""/>
        ${product.discount ? `<div class="product-discount">-${product.discount}%</div>` : ""}
      </div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <div class="product-name">${product.name}</div>
        <button class="btn-toggle-desc" onclick="toggleDesc(this)">▼ Деталі</button>
        <div class="product-desc">${product.desc}</div>
        <div class="product-footer">
          <div>
            <div class="product-price">${product.price}₴</div>
            ${product.oldPrice ? `<div class="product-old-price">${product.oldPrice}₴</div>` : ""}
          </div>
          <button class="btn-add" onclick="addToCart(${product.id})">+Кошик</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  btn.classList.toggle("hidden", visibleCount >= list.length);
}

function toggleDesc(btn) {
  const desc = btn.nextElementSibling;
  desc.classList.toggle("visible");
  btn.textContent = desc.classList.contains("visible") ? "▲ Сховати" : "▼ Деталі";
}

function loadMore() {
  visibleCount += 3;
  applyFilters();
}

// ==================== GRAPHICS 2D (ЛАБ 3) ====================
function updateChart(filteredData) {
  const canvasElement = document.getElementById('myChart');
  if (!canvasElement) return;
  const ctx = canvasElement.getContext('2d');

  // Збираємо всі унікальні категорії
  const categories = ["Худі", "Джинси", "Куртки", "Футболки", "Светри", "Шорти"];
  const counts = categories.map(cat => filteredData.filter(p => p.category === cat).length);

  if (myChart) myChart.destroy();

  myChart = new Chart(ctx, {
    type: currentChartType,
    data: {
      labels: categories,
      datasets: [{
        label: 'Кількість пропозицій',
        data: counts,
        backgroundColor: ['#ff6b35', '#34e89e', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'],
        borderColor: '#222',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#fff', font: { family: 'Manrope' } } }
      },
      scales: currentChartType !== 'pie' ? {
        y: { ticks: { color: '#fff' }, grid: { color: '#444' } },
        x: { ticks: { color: '#fff' }, grid: { color: '#444' } }
      } : {}
    }
  });
}

function setChartType(type, btnEl) {
  currentChartType = type;
  document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  applyFilters();
}

// ==================== GALLERY ====================
function initGallery() {
  const grid = document.getElementById("galleryGrid");
  galleryData.forEach((item, i) => {
    const element = document.createElement("div");
    element.className = "gallery-item";
    const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F"];
    element.innerHTML = `
      <div class="gallery-img" style="background:linear-gradient(135deg,${colors[i]},${colors[(i + 1) % colors.length]})">
        <span>${i + 1}</span>
      </div>
      <div class="gallery-caption">
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    `;
    element.onclick = () => element.classList.toggle("open");
    grid.appendChild(element);
  });
}

// ==================== CART (ЗМІНЕНО ДЛЯ ЛАБ 3) ====================
function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("open");
}

function addToCart(id) {
  const product = productsData.find(x => x.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++; // Запобігання дублюванню
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if(item) {
    item.qty += delta;
    if(item.qty < 1) item.qty = 1;
    renderCart();
  }
}

function setQty(id, value) {
  const item = cart.find(x => x.id === id);
  if(item) {
    let val = parseInt(value);
    item.qty = isNaN(val) || val < 1 ? 1 : val;
    renderCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSum = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartTotal.textContent = totalSum;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="cart-empty">Порожній 🛒</p>`;
    return;
  }

  cartItems.innerHTML = "";
  cart.forEach(item => {
    const element = document.createElement("div");
    element.className = "cart-item";
    // ДОДАНО: Керування кількістю (+/-) та загальна сума позиції (Лаб 3)
    element.innerHTML = `
      <div class="cart-item-icon">
        <img src="${item.img}" alt=""/>
      </div>
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${item.price}₴ / шт</span>
      </div>
      <div class="cart-qty">
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <input type="number" value="${item.qty}" min="1" onchange="setQty(${item.id}, this.value)">
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
      <div style="font-weight:bold; font-size:14px; margin-left:10px;">${item.price * item.qty}₴</div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" style="margin-left:auto;">
        <i class="fas fa-trash-alt"></i>
      </button>
    `;
    cartItems.appendChild(element);
  });
}

function checkout() {
  if (cart.length === 0) {
    alert("Додайте товари!");
    return;
  }
  alert("✅ Замовлення відправлено! Дякуємо.");
  cart = [];
  renderCart();
  toggleCart();
}

// ==================== SUBSCRIBE ====================
function acceptSubscribe() {
  localStorage.setItem("subscribed", "true");
  document.getElementById("subscribeBar").classList.remove("show");
  showToast("✅ Дякуємо!");
}

function denySubscribe() {
  document.getElementById("subscribeBar").classList.remove("show");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// ==================== MODALS ====================
function openModal(id) {
  document.getElementById(id).classList.add("show");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("show");
}

function overlayClick(e, id) {
  if (e.target === document.getElementById(id)) closeModal(id);
}

function switchTab(tab) {
  document.getElementById("loginForm").style.display = tab === "login" ? "block" : "none";
  document.getElementById("registerForm").style.display = tab === "register" ? "block" : "none";
  document.getElementById("tabLogin").classList.toggle("active", tab === "login");
  document.getElementById("tabRegister").classList.toggle("active", tab === "register");
}

// ==================== NAVIGATION ====================
function toggleBurger() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

function closeBurger() {
  document.getElementById("mobileMenu").classList.remove("open");
}

// ==================== SUBSCRIBE BAR ====================
function initSubscribe() {
  if (localStorage.getItem("subscribed")) return;
  setTimeout(() => {
    document.getElementById("subscribeBar").classList.add("show");
  }, 3000);
}

// ==================== AD MODAL ====================
function initAdModal() {
  setTimeout(() => {
    if (!adShown) {
      adShown = true;
      openModal("adModal");
      startAdTimer();
    }
  }, 15000);
}

function startAdTimer() {
  let seconds = 5;
  const countdownEl = document.getElementById("adCountdown");
  const closeBtn = document.getElementById("adClose");

  countdownEl.textContent = seconds;
  const timer = setInterval(() => {
    seconds--;
    countdownEl.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(timer);
      closeBtn.classList.remove("disabled");
      closeBtn.disabled = false;
    }
  }, 1000);
}

// ==================== FLOATING AD ====================
function closeFloatingAd() {
  const el = document.getElementById("floatingAd");
  if(el) el.style.display = "none";
}

// ==================== SCROLL HANDLERS ====================
function initScrollHandlers() {
  const scrollTopBtn = document.getElementById("scrollTop");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const pageHeight = document.body.scrollHeight - windowHeight;

    if (scrollY > windowHeight * (2 / 3)) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }

    if (!adShown && scrollY > windowHeight * 1.5) {
      adShown = true;
      openModal("adModal");
      startAdTimer();
    }
  });
}

// ==================== INIT ====================
document.addEventListener("DOMContentLoaded", () => {
  initCarousel();
  initNews();
  initCatalog(); // Це також викличе updateChart()
  initGallery();
  initSubscribe();
  initAdModal();
  initScrollHandlers();
});

// Backward compatibility
function rfc(id) {
  removeFromCart(id);
}
