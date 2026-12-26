const APP_CONFIG = Object.freeze({
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbxzRxc9vgi7aSkK-vRTfGud_wWp6njVcaKOnVBzkbaT7_TiBAruk4nBoImW3hGBct0d/exec",
  imageBaseUrl: "https://raw.githubusercontent.com/helloalltraders-hub/gi-ra-nith-coffee-pos/main/",
  defaultImage: "iced-americano.png",
  exchangeRate: 4100,
  readyStatusText: "រួចរាល់សម្រាប់ការលក់ / Ready",
  statusResetMs: 4000,
  sweets: Object.freeze(["0%", "10%", "25%", "40%", "50%", "75%", "100%"]),
  noSweetCategories: Object.freeze(["soft-drink", "food"]),
  categories: Object.freeze([
    { id: "all", label: "ទាំងអស់" },
    { id: "hot", label: "ក្ដៅ" },
    { id: "coffee", label: "កាហ្វេ" },
    { id: "tea", label: "តែ & ទឹកដោះគោ" },
    { id: "frappe", label: "ក្រឡុក" },
    { id: "cream", label: "គ្រីម" },
    { id: "soda", label: "សូដា" },
    { id: "soft-drink", label: "ភេសជ្ជៈកំប៉ុង" },
    { id: "food", label: "អាហារ" }
  ])
});

const MENU = [
  { nameKh: "ហត អាមេរិកខេណូ", nameEn: "Hot Americano", priceKhr: 6000, cat: "coffee", isHot: true, image: "hot-americano.png" },
  { nameKh: "ហត អេប្រេសសូ", nameEn: "Hot Espresso", priceKhr: 6000, cat: "coffee", isHot: true, image: "hot-espresso.png" },
  { nameKh: "ហត ខាពូឈីណូ", nameEn: "Hot Cappuccino", priceKhr: 6000, cat: "coffee", isHot: true, image: "hot-cappuccino.png" },
  { nameKh: "ហត ឡាតេ", nameEn: "Hot Latte", priceKhr: 6000, cat: "coffee", isHot: true, image: "hot-latte.png" },
  { nameKh: "ហត ម៉ូកា", nameEn: "Hot Mocha", priceKhr: 6000, cat: "coffee", isHot: true, image: "hot-mocha.png" },
  { nameKh: "ហត ម៉ាឈីអាតូ", nameEn: "Hot Macchiato", priceKhr: 6000, cat: "coffee", isHot: true, image: "hot-macchiato.png" },
  { nameKh: "ហត ម៉ាតឆា ឡាតេ", nameEn: "Hot Matcha Latte", priceKhr: 6000, cat: "tea", isHot: true, image: "hot-matcha-latte.png" },
  { nameKh: "តែបៃតង ក្ដៅ", nameEn: "Hot Green Tea", priceKhr: 6000, cat: "tea", isHot: true, image: "hot-green-tea.png" },
  { nameKh: "សូកូឡា ក្ដៅ", nameEn: "Hot Chocolate", priceKhr: 6000, cat: "tea", isHot: true, image: "hot-chocolate.png" },
  { nameKh: "កាហ្វេ ទឹកដោះគោ", nameEn: "Milk Coffee", priceKhr: 6000, cat: "coffee", image: "milk-coffee.png" },
  { nameKh: "កាហ្វេដូង ទឹកដោះគោ", nameEn: "Coconut Milk Coffee", priceKhr: 7000, cat: "coffee", image: "coconut-milk-coffee.png" },
  { nameKh: "កាហ្វេ ហ្វីន", nameEn: "Phin Coffee", priceKhr: 3000, cat: "coffee", image: "phin-coffee.png" },
  { nameKh: "កាហ្វេដូង ហ្វីន", nameEn: "Coconut Phin Coffee", priceKhr: 5000, cat: "coffee", image: "coconut-phin-coffee.png" },
  { nameKh: "អាយ អាមេរិកខេណូ", nameEn: "Iced Americano", priceKhr: 5000, cat: "coffee", image: APP_CONFIG.defaultImage },
  { nameKh: "អាយ អេប្រេសសូ", nameEn: "Iced Espresso", priceKhr: 5000, cat: "coffee", image: "iced-espresso.png" },
  { nameKh: "អាយ ខាពូឈីណូ", nameEn: "Iced Cappuccino", priceKhr: 6000, cat: "coffee", image: "iced-cappuccino.png" },
  { nameKh: "អាយ ឡាតេ", nameEn: "Iced Latte", priceKhr: 6000, cat: "coffee", image: "iced-latte.png" },
  { nameKh: "សូកូឡា ឡាតេ", nameEn: "Chocolate Latte", priceKhr: 6000, cat: "coffee", image: "chocolate-latte.png" },
  { nameKh: "កាម៉ាប់ ម៉ាប់", nameEn: "Cocoa Sticky", priceKhr: 6000, cat: "coffee", image: "cocoa-sticky.png" },
  { nameKh: "អាយ ម៉ូកា", nameEn: "Iced Mocha", priceKhr: 6000, cat: "coffee", image: "iced-mocha.png" },
  { nameKh: "អាយ ម៉ាឈីអាតូ", nameEn: "Iced Macchiato", priceKhr: 6000, cat: "coffee", image: "iced-macchiato.png" },
  { nameKh: "ម៉ាតឆា ឡាតេ", nameEn: "Matcha Latte", priceKhr: 5000, cat: "tea", image: "matcha-latte.png" },
  { nameKh: "ម៉ាតឆា ស្ត្របឺរី", nameEn: "Matcha Strawberry", priceKhr: 7000, cat: "tea", image: "matcha-strawberry.png" },
  { nameKh: "ផាសិន ទឹកដោះគោ", nameEn: "Passion Milk", priceKhr: 4000, cat: "tea", image: "passion-milk.png" },
  { nameKh: "សារ៉ូ ទឹកដោះគោ", nameEn: "Pink Milk", priceKhr: 4000, cat: "tea", image: "pink-milk.png" },
  { nameKh: "អូវ៉ាន់ទីន ទឹកដោះគោ", nameEn: "Ovaltine Milk", priceKhr: 4000, cat: "tea", image: "ovaltine-milk.png" },
  { nameKh: "តែទឹកឃ្មុំ ក្រូចឆ្មារ", nameEn: "Honey Lemon Tea", priceKhr: 5000, cat: "tea", image: "honey-lemon-tea.png" },
  { nameKh: "តែម្លិះ ទឹកឃ្មុំ", nameEn: "Jasmine Honey Tea", priceKhr: 5000, cat: "tea", image: "jasmine-honey-tea.png" },
  { nameKh: "តែអ៊ូឡុង ទឹកដោះគោ", nameEn: "Oolong Milk Tea", priceKhr: 4000, cat: "tea", image: "oolong-milk-tea.png" },
  { nameKh: "តែអ៊ូឡុង គុជ", nameEn: "Oolong Milk Boba Tea", priceKhr: 5000, cat: "tea", image: "oolong-milk-boba-tea.png" },
  { nameKh: "ត្រាវ ទឹកដោះគោ", nameEn: "Taro Milk Tea", priceKhr: 4000, cat: "tea", image: "taro-milk-tea.png" },
  { nameKh: "ត្រាវគុជ ទឹកដោះគោ", nameEn: "Taro Milk Boba Tea", priceKhr: 5000, cat: "tea", image: "taro-milk-boba-tea.png" },
  { nameKh: "ដំឡូង ទឹកដោះគោ", nameEn: "Potato Milk Tea", priceKhr: 4000, cat: "tea", image: "potato-milk-tea.png" },
  { nameKh: "ដំឡូងគុជ ទឹកដោះគោ", nameEn: "Potato Milk Boba Tea", priceKhr: 5000, cat: "tea", image: "potato-milk-boba-tea.png" },
  { nameKh: "ត្រាវដំឡូង ទឹកដោះគោ", nameEn: "Taro-Potato Milk Tea", priceKhr: 4000, cat: "tea", image: "taro-potato-milk-tea.png" },
  { nameKh: "ត្រាវដំឡូងគុជ ទឹកដោះគោ", nameEn: "Taro-Potato Milk Boba Tea", priceKhr: 5000, cat: "tea", image: "taro-potato-milk-boba-tea.png" },
  { nameKh: "តែមេអំបៅ ទឹកដោះគោ", nameEn: "Butterfly Pea Flower Milk Tea", priceKhr: 4000, cat: "tea", image: "butterfly-pea-flower-milk-tea.png" },
  { nameKh: "តែមេអំបៅគុជ ទឹកដោះគោ", nameEn: "Butterfly Pea Flower Boba Tea", priceKhr: 5000, cat: "tea", image: "butterfly-pea-flower-boba-tea.png" },
  { nameKh: "តែមេអំបៅ ដូងក្រអូប", nameEn: "Coconut Butterfly Pea Flower Milk Tea", priceKhr: 5000, cat: "tea", image: "coconut-butterfly-pea-flower-milk-tea.png" },
  { nameKh: "តែមេអំបៅគុជ ដូងក្រអូប", nameEn: "Coconut Butterfly Pea Flower Boba Tea", priceKhr: 6000, cat: "tea", image: "coconut-butterfly-pea-flower-boba-tea.png" },
  { nameKh: "តែបៃតង ទឹកដោះគោ", nameEn: "Green Tea Milk", priceKhr: 4000, cat: "tea", image: "green-tea-milk.png" },
  { nameKh: "តែបៃតង គុជ", nameEn: "Bubble Green Tea Milk", priceKhr: 5000, cat: "tea", image: "bubble-green-tea-milk.png" },
  { nameKh: "តែក្រហម ទឹកដោះគោ", nameEn: "Red Tea Milk", priceKhr: 4000, cat: "tea", image: "red-tea-milk.png" },
  { nameKh: "មៀល ធី", nameEn: "Milk Tea", priceKhr: 5000, cat: "tea", image: "milk-tea.png" },
  { nameKh: "តែ ក្រូចឆ្មារ", nameEn: "Lemon Tea", priceKhr: 3000, cat: "tea", image: "lemon-tea.png" },
  { nameKh: "ស្ត្របឺរី ក្រឡុក", nameEn: "Strawberry Frappe", priceKhr: 6000, cat: "frappe", image: "strawberry-frappe.png" },
  { nameKh: "អូវ៉ាន់ទីន ក្រឡុក", nameEn: "Ovaltine Frappe", priceKhr: 6000, cat: "frappe", image: "ovaltine-frappe.png" },
  { nameKh: "ផាសិន ក្រឡុក", nameEn: "Passion Frappe", priceKhr: 6000, cat: "frappe", image: "passion-frappe.png" },
  { nameKh: "ប័រ ក្រឡុក", nameEn: "Avocado Frappe", priceKhr: 6000, cat: "frappe", image: "avocado-frappe.png" },
  { nameKh: "ដូង ក្រឡុក", nameEn: "Coconut Frappe", priceKhr: 6000, cat: "frappe", image: "coconut-frappe.png" },
  { nameKh: "ផាសិន គ្រីម", nameEn: "Passion Cream", priceKhr: 6000, cat: "cream", image: "passion-cream.png" },
  { nameKh: "តែបៃតង គ្រីម ឈីស", nameEn: "Green Tea Cheese Cream", priceKhr: 6000, cat: "cream", image: "green-tea-cheese-cream.png" },
  { nameKh: "កាហ្វេដូង គ្រីម", nameEn: "Coconut Cream Coffee", priceKhr: 8000, cat: "cream", image: "coconut-cream-coffee.png" },
  { nameKh: "កាហ្វេដូង ហ្វីនគ្រីម", nameEn: "Coconut Cream Phin Coffee", priceKhr: 6000, cat: "cream", image: "coconut-cream-phin-coffee.png" },
  { nameKh: "កាហ្វេ គ្រីម ប្រៃ", nameEn: "Salted Cream Coffee", priceKhr: 6000, cat: "cream", image: "salted-cream-coffee.png" },
  { nameKh: "ម៉ាតឆា គ្រីម", nameEn: "Matcha Cream Latte", priceKhr: 6000, cat: "cream", image: "matcha-cream-latte.png" },
  { nameKh: "ស្ត្របឺរី គ្រីម", nameEn: "Strawberry Cream", priceKhr: 6000, cat: "cream", image: "strawberry-cream.png" },
  { nameKh: "សូកូឡា គ្រីម អូរីអូ", nameEn: "Chocolate Oreo Cream", priceKhr: 6000, cat: "cream", image: "chocolate-oreo-cream.png" },
  { nameKh: "តែអ៊ូឡុង គ្រីម ប្រៃ", nameEn: "Oolong Salted Cream Tea", priceKhr: 6000, cat: "cream", image: "oolong-salted-cream-tea.png" },
  { nameKh: "ប្លូរបឺរី គ្រីម", nameEn: "Blueberry Cream", priceKhr: 6000, cat: "cream", image: "blueberry-cream.png" },
  { nameKh: "ស្ត្របឺរី សូដា", nameEn: "Strawberry Soda", priceKhr: 5000, cat: "soda", image: "strawberry-soda.png" },
  { nameKh: "ផាសិន សូដា", nameEn: "Passion Soda", priceKhr: 5000, cat: "soda", image: "passion-soda.png" },
  { nameKh: "ប្លូរ ហាវៃ សូដា", nameEn: "Blue Hawaii Soda", priceKhr: 5000, cat: "soda", image: "blue-hawaii-soda.png" },
  { nameKh: "ប្លូរបឺរី សូដា", nameEn: "Blueberry Soda", priceKhr: 5000, cat: "soda", image: "blueberry-soda.png" },
  { nameKh: "ទឹកពិសារ គុណភាពខ្ពស់", nameEn: "Premium Water", priceKhr: 1000, cat: "soft-drink", image: "premium-water.png" },
  { nameKh: "ទឹកពិសារ ធម្មតា", nameEn: "Regular Water", priceKhr: 500, cat: "soft-drink", image: "regular-water.png" },
  { nameKh: "កូកា កូឡា", nameEn: "Coca Cola", priceKhr: 3000, cat: "soft-drink", image: "coca-cola.png" },
  { nameKh: "ប៉ិប ស៊ី", nameEn: "Pepsi", priceKhr: 3000, cat: "soft-drink", image: "pepsi.png" },
  { nameKh: "ស្ទីង", nameEn: "Sting", priceKhr: 3000, cat: "soft-drink", image: "sting.png" },
  { nameKh: "បាកាស", nameEn: "Bacchus", priceKhr: 3500, cat: "soft-drink", image: "bacchus.png" },
  { nameKh: "វើក", nameEn: "Wurkz", priceKhr: 3000, cat: "soft-drink", image: "wurkz.png" },
  { nameKh: "គីង កុង", nameEn: "King Kong", priceKhr: 3000, cat: "soft-drink", image: "king-kong.png" },
  { nameKh: "អិចប្រេស", nameEn: "Express", priceKhr: 3000, cat: "soft-drink", image: "express.png" },
  { nameKh: "ប៉ូការី ស្វេត", nameEn: "Pocari Sweat", priceKhr: 3500, cat: "soft-drink", image: "pocari-sweat.png" },
  { nameKh: "មីកំប៉ុង", nameEn: "Noodles", priceKhr: 2500, cat: "food", image: "noodles.png" },
  { nameKh: "នំកញ្ចប់ ធំ", nameEn: "Cakes-Donuts Big", priceKhr: 1000, cat: "food", image: "cakes-donuts-big.png" },
  { nameKh: "នំកញ្ចប់ តូច", nameEn: "Cakes-Donuts Small", priceKhr: 500, cat: "food", image: "cakes-donuts-small.png" },
  { nameKh: "ស្ករគ្រាប់", nameEn: "Candy", priceKhr: 500, cat: "food", image: "candy.png" }
];

const state = {
  category: "all",
  sweet: "100%",
  selectedCartIdx: null,
  cart: [],
  statusResetTimer: null,
  cartScrollTimer: null,
  cartSyncLockTimer: null,
  cartSyncLocked: false,
  isSubmitting: false
};

const dom = {
  searchInput: document.getElementById("searchInput"),
  categoryBar: document.getElementById("categoryBar"),
  sweetnessBar: document.getElementById("sweetnessBar"),
  menuGrid: document.getElementById("menuGrid"),
  cartPanel: document.querySelector(".cart-panel"),
  cartList: document.getElementById("cartList"),
  cartCountBadge: document.getElementById("cartCountBadge"),
  totalKhr: document.getElementById("totalKhr"),
  totalUsd: document.getElementById("totalUsd"),
  paymentMethod: document.getElementById("paymentMethod"),
  clearBtn: document.getElementById("clearBtn"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  summaryBtn: document.getElementById("summaryBtn"),
  statusText: document.getElementById("statusText")
};

function supportsSweetness(cat) {
  return !APP_CONFIG.noSweetCategories.includes(cat);
}

function normalizeCartItem_(item) {
  return {
    ...item,
    sweet: supportsSweetness(item.cat) ? (item.sweet || state.sweet) : null
  };
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDisplayName(item) {
  return `${item.nameKh} / ${item.nameEn}`;
}

function roundUpQuarterUsd(rawUsd) {
  if (!rawUsd || rawUsd <= 0) return 0;
  return Math.ceil((rawUsd - 1e-9) * 4) / 4;
}

function resolveImageUrl(image) {
  const target = image || APP_CONFIG.defaultImage;
  if (/^https?:\/\//i.test(target)) return target;
  return APP_CONFIG.imageBaseUrl + target.replace(/^\/+/, "");
}

function setTemporaryStatus(message, resetAfterMs = APP_CONFIG.statusResetMs) {
  if (!dom.statusText) return;
  dom.statusText.textContent = message;
  if (state.statusResetTimer !== null) {
    clearTimeout(state.statusResetTimer);
    state.statusResetTimer = null;
  }
  if (resetAfterMs > 0) {
    state.statusResetTimer = setTimeout(() => {
      dom.statusText.textContent = APP_CONFIG.readyStatusText;
      state.statusResetTimer = null;
    }, resetAfterMs);
  }
}

function findCartIndex_(list, target) {
  return list.findIndex(
    c =>
      c.name === target.name &&
      c.priceKhr === target.priceKhr &&
      c.cat === target.cat &&
      c.sweet === target.sweet
  );
}

function setSubmittingState_(submitting) {
  state.isSubmitting = submitting;
  if (dom.checkoutBtn) dom.checkoutBtn.disabled = submitting;
  if (dom.summaryBtn) dom.summaryBtn.disabled = submitting;
  if (dom.clearBtn) dom.clearBtn.disabled = submitting;
  if (dom.paymentMethod) dom.paymentMethod.disabled = submitting;
}

function lockCartScrollSync_(durationMs = 220) {
  state.cartSyncLocked = true;
  if (state.cartSyncLockTimer !== null) {
    clearTimeout(state.cartSyncLockTimer);
  }
  state.cartSyncLockTimer = setTimeout(() => {
    state.cartSyncLocked = false;
    state.cartSyncLockTimer = null;
  }, durationMs);
}

function syncSweetnessBarToSelectedItem_() {
  if (state.selectedCartIdx === null) return;
  const item = state.cart[state.selectedCartIdx];
  if (!item || !supportsSweetness(item.cat) || !item.sweet) return;
  if (state.sweet !== item.sweet) {
    state.sweet = item.sweet;
    renderSweetness();
  }
}

function handleCartScrollSync_() {
  if (state.cartSyncLocked || !dom.cartList || !state.cart.length) return;
  const rows = dom.cartList.querySelectorAll(".cart-row");
  if (!rows.length) return;

  const listRect = dom.cartList.getBoundingClientRect();
  let closestIdx = 0;
  let closestDist = Infinity;

  rows.forEach((row, idx) => {
    const rect = row.getBoundingClientRect();
    const dist = Math.abs(rect.top - listRect.top);
    if (dist < closestDist) {
      closestDist = dist;
      closestIdx = idx;
    }
  });

  if (state.selectedCartIdx !== closestIdx) {
    state.selectedCartIdx = closestIdx;
    rows.forEach((row, idx) => {
      row.classList.toggle("selected", idx === closestIdx);
    });
    syncSweetnessBarToSelectedItem_();
  }
}

function bindEvents() {
  if (dom.searchInput) dom.searchInput.addEventListener("input", renderMenu);
  if (dom.clearBtn) dom.clearBtn.addEventListener("click", clearCart);
  if (dom.checkoutBtn) dom.checkoutBtn.addEventListener("click", checkout);
  if (dom.summaryBtn) dom.summaryBtn.addEventListener("click", sendDailySummary);
  if (dom.cartList) {
    dom.cartList.addEventListener("scroll", () => {
      if (state.cartSyncLocked) return;
      clearTimeout(state.cartScrollTimer);
      state.cartScrollTimer = setTimeout(handleCartScrollSync_, 80);
    }, { passive: true });
  }
}

function renderCategories() {
  if (!dom.categoryBar) return;
  dom.categoryBar.innerHTML = "";
  APP_CONFIG.categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn" + (cat.id === state.category ? " active" : "");
    btn.textContent = cat.label;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(cat.id === state.category));
    btn.addEventListener("click", () => {
      state.category = cat.id;
      renderCategories();
      renderMenu();
    });
    dom.categoryBar.appendChild(btn);
  });
}

function renderSweetness() {
  if (!dom.sweetnessBar) return;
  dom.sweetnessBar.innerHTML = "";
  APP_CONFIG.sweets.forEach(sweet => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sweet-btn" + (sweet === state.sweet ? " active" : "");
    btn.textContent = sweet;
    btn.setAttribute("aria-pressed", String(sweet === state.sweet));
    btn.addEventListener("click", () => applySweetness(sweet));
    dom.sweetnessBar.appendChild(btn);
  });
}

function renderMenu() {
  if (!dom.menuGrid) return;
  const query = (dom.searchInput?.value || "").trim().toLowerCase();
  const filtered = MENU.filter(item => {
    const matchCat =
      state.category === "all" ||
      (state.category === "hot" ? Boolean(item.isHot) : item.cat === state.category);
    const matchQuery =
      !query ||
      item.nameKh.toLowerCase().includes(query) ||
      item.nameEn.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  dom.menuGrid.innerHTML = "";
  filtered.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-item";

    const imgSrc = escapeHtml_(resolveImageUrl(item.image));
    const altText = escapeHtml_(item.nameEn);
    const khText = escapeHtml_(item.nameKh);
    const enText = escapeHtml_(item.nameEn);

    btn.innerHTML =
      `<span class="menu-name">` +
        `<span class="menu-kh">${khText}</span>` +
        `<span class="menu-en">${enText}</span>` +
      `</span>` +
      `<img class="menu-thumb-col" src="${imgSrc}" alt="${altText}" loading="lazy" />` +
      `<span class="menu-price">${item.priceKhr.toLocaleString()} ៛</span>` +
      `<span class="menu-add">+</span>`;

    const imgEl = btn.querySelector(".menu-thumb-col");
    imgEl.addEventListener("error", () => {
      if (imgEl.dataset.fallbackApplied) {
        imgEl.style.display = "none";
        return;
      }
      imgEl.dataset.fallbackApplied = "1";
      imgEl.src = resolveImageUrl(APP_CONFIG.defaultImage);
    });

    btn.addEventListener("click", () => addToCart(item));
    dom.menuGrid.appendChild(btn);
  });
}

function applySweetness(newSweet) {
  state.sweet = newSweet;
  renderSweetness();
  if (state.selectedCartIdx !== null && state.cart[state.selectedCartIdx]) {
    const selectedItem = state.cart[state.selectedCartIdx];
    if (supportsSweetness(selectedItem.cat)) {
      updateCartItemSweetness(state.selectedCartIdx, newSweet);
    }
  }
}

function mergeCart(preferredIdx = 0) {
  const merged = [];
  let nextIdx = null;

  state.cart.forEach((item, idx) => {
    const normalizedItem = normalizeCartItem_(item);
    const foundIdx = findCartIndex_(merged, normalizedItem);
    if (foundIdx !== -1) {
      merged[foundIdx].qty += normalizedItem.qty;
      if (idx === preferredIdx) nextIdx = foundIdx;
    } else {
      merged.push(normalizedItem);
      if (idx === preferredIdx) nextIdx = merged.length - 1;
    }
  });

  state.cart = merged;
  state.selectedCartIdx = state.cart.length ? (nextIdx ?? 0) : null;
}

function addToCart(item) {
  const candidate = normalizeCartItem_({
    name: formatDisplayName(item),
    cat: item.cat,
    priceKhr: item.priceKhr,
    sweet: state.sweet,
    qty: 1
  });
  const existingIdx = findCartIndex_(state.cart, candidate);

  if (existingIdx !== -1) {
    state.cart[existingIdx].qty += 1;
    state.selectedCartIdx = existingIdx;
  } else {
    state.cart.push(candidate);
    state.selectedCartIdx = state.cart.length - 1;
  }

  lockCartScrollSync_(240);
  renderCart({ focusSelected: true });
}

function updateCartItemSweetness(idx, newSweet) {
  const item = state.cart[idx];
  if (!item || !supportsSweetness(item.cat)) return;
  item.sweet = newSweet;
  state.sweet = newSweet;
  renderSweetness();
  mergeCart(idx);
  lockCartScrollSync_(220);
  renderCart({ focusSelected: true });
}

function changeQty(idx, delta) {
  if (!state.cart[idx]) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
    state.selectedCartIdx = state.cart.length ? Math.min(idx, state.cart.length - 1) : null;
  } else {
    state.selectedCartIdx = idx;
  }
  lockCartScrollSync_(200);
  renderCart({ focusSelected: true });
}

function clearCart() {
  state.cart = [];
  state.selectedCartIdx = null;
  renderCart();
}

function getTotals() {
  const totalKhr = state.cart.reduce((sum, item) => sum + item.priceKhr * item.qty, 0);
  const totalCups = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalUsd = roundUpQuarterUsd(totalKhr / APP_CONFIG.exchangeRate);
  return { totalKhr, totalUsd, totalCups };
}

function renderCart(options = {}) {
  const { focusSelected = false } = options;
  if (!dom.cartList) return;
  dom.cartList.innerHTML = "";
  if (dom.cartPanel) {
    dom.cartPanel.classList.toggle("is-empty", state.cart.length === 0);
  }

  if (!state.cart.length) {
    const empty = document.createElement("div");
    empty.className = "cart-empty";
    empty.textContent = "មិនទាន់មានភេសជ្ជៈក្នុងកន្ត្រកទេ";
    dom.cartList.appendChild(empty);
  } else {
    state.cart.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "cart-row" + (idx === state.selectedCartIdx ? " selected" : "");
      row.addEventListener("click", () => {
        state.selectedCartIdx = idx;
        syncSweetnessBarToSelectedItem_();
        lockCartScrollSync_(200);
        renderCart({ focusSelected: true });
      });

      const title = document.createElement("span");
      title.className = "cart-item-title";
      title.textContent = `${item.name} `;
      const qtyBold = document.createElement("b");
      qtyBold.textContent = `x${item.qty}`;
      title.appendChild(qtyBold);

      const controls = document.createElement("span");
      controls.className = "qty-controls";
      controls.addEventListener("click", e => e.stopPropagation());

      if (supportsSweetness(item.cat)) {
        const sweetSelect = document.createElement("select");
        sweetSelect.className = "cart-sweet-select";
        APP_CONFIG.sweets.forEach(s => {
          const opt = document.createElement("option");
          opt.value = s;
          opt.textContent = s;
          opt.selected = s === item.sweet;
          sweetSelect.appendChild(opt);
        });
        sweetSelect.addEventListener("change", () => updateCartItemSweetness(idx, sweetSelect.value));
        controls.appendChild(sweetSelect);
      }

      const sub = document.createElement("span");
      sub.className = "qty-sub";
      sub.textContent = `${(item.priceKhr * item.qty).toLocaleString()} ៛`;

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "qty-btn qty-minus";
      minusBtn.textContent = "-";
      minusBtn.addEventListener("click", () => changeQty(idx, -1));

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "qty-btn qty-plus";
      plusBtn.textContent = "+";
      plusBtn.addEventListener("click", () => changeQty(idx, 1));

      controls.append(sub, minusBtn, plusBtn);
      row.append(title, controls);
      dom.cartList.appendChild(row);
    });
  }

  requestAnimationFrame(() => {
    if (!dom.cartList) return;
    dom.cartList.scrollTop = dom.cartList.scrollHeight;
    if (focusSelected && state.selectedCartIdx !== null) {
      const selectedRow = dom.cartList.children[state.selectedCartIdx];
      if (selectedRow && typeof selectedRow.scrollIntoView === "function") {
        selectedRow.scrollIntoView({ block: "nearest" });
      }
    }
  });

  const { totalKhr, totalUsd, totalCups } = getTotals();
  if (dom.cartCountBadge) dom.cartCountBadge.textContent = `${totalCups} cups`;
  if (dom.totalKhr) dom.totalKhr.textContent = `សរុប: ${totalKhr.toLocaleString()} ៛`;
  if (dom.totalUsd) dom.totalUsd.textContent = `$${totalUsd.toFixed(2)}`;
}

async function postToScript(payload, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(APP_CONFIG.googleScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const rawText = await res.text();
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    try {
      return JSON.parse(rawText);
    } catch (_) {
      throw new Error("Invalid JSON response from server");
    }
  } finally {
    clearTimeout(timer);
  }
}

async function checkout() {
  if (state.isSubmitting) return;
  if (!state.cart.length) {
    alert("សូមជ្រើសរើសភេសជ្ជៈជាមុនសិន!");
    return;
  }

  setSubmittingState_(true);
  setTemporaryStatus("⏳ កំពុងរក្សាទុកចូល របាយការណ៍បញ្ជីលក់ & ផ្ញើទៅ Owner...", 0);

  const { totalKhr, totalUsd } = getTotals();
  const payment = dom.paymentMethod?.value || "Unknown";

  const payload = {
    action: "new_order",
    items: state.cart.map(item => {
      const lineKhr = item.priceKhr * item.qty;
      const lineUsd = roundUpQuarterUsd(lineKhr / APP_CONFIG.exchangeRate);
      return {
        name: item.name,
        sweet: supportsSweetness(item.cat) ? (item.sweet || "100%") : "-",
        qty: item.qty,
        price: lineUsd,
        priceKhr: lineKhr
      };
    }),
    totalUsd,
    totalKhr,
    payment
  };

  try {
    const result = await postToScript(payload);
    if (result.status === "success") {
      clearCart();
      setTemporaryStatus(`✅ ជោគជ័យ! Order #${result.orderId} បានកត់ចូល របាយការណ៍បញ្ជីលក់`);
    } else {
      setTemporaryStatus(`❌ កំហុស៖ ${result.message || "មិនអាចរក្សាទុកបាន"}`, 5000);
    }
  } catch (err) {
    setTemporaryStatus(`❌ មានបញ្ហាការតភ្ជាប់៖ ${err.message}`, 5000);
  } finally {
    setSubmittingState_(false);
  }
}

async function sendDailySummary() {
  if (state.isSubmitting) return;

  setSubmittingState_(true);
  setTemporaryStatus("⏳ កំពុងសរុបបញ្ជីប្រចាំថ្ងៃពី របាយការណ៍លក់...", 0);

  try {
    const result = await postToScript({ action: "daily_summary" });
    if (result.status === "success") {
      setTemporaryStatus("✅ បានផ្ញើរបាយការណ៍បិទបញ្ជីទៅ Owner រួចរាល់!");
    } else if (result.status === "empty") {
      setTemporaryStatus("ℹ️ ថ្ងៃនេះមិនទាន់មានទិន្នន័យលក់ក្នុង បញ្ជីរបាយការណ៍ទេ។");
    } else {
      setTemporaryStatus(`❌ កំហុស៖ ${result.message || "មិនអាចបិទបញ្ជីបាន"}`, 5000);
    }
  } catch (err) {
    setTemporaryStatus(`❌ បរាជ័យ៖ ${err.message}`, 5000);
  } finally {
    setSubmittingState_(false);
  }
}

bindEvents();
renderCategories();
renderSweetness();
renderMenu();
renderCart();