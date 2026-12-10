const WHATSAPP_NUMBER = "255768957143";

const formatTZS = (amount) =>
  `TZS ${Number(amount).toLocaleString("en-TZ")}`;


/* =========================================================
   MENU DATA
========================================================= */


const menuData = {
  "Breakfast": [
    ["Easy Breakfast", 6000],
    ["Egg & Avo Smash Toast", 8000],
    ["Spanish Omelette", 8000],
    ["Soup of the Day", 10000],
    ["Kienyeji Chicken Soup & Chapati", 10000],
    ["Healthy Breakfast", 15000]
  ],

  "Burgers": [
    ["Veggie Burger", 10000],
    ["Chicken Mozzarella Burger", 12000],
    ["Classic Cheese Beef Burger", 15000]
  ],

  "Pasta": [
    ["Spaghetti Bolognese", 12000],
    ["Vegan Pasta", 12000],
    ["Chicken Alfredo Pasta", 12000]
  ],

  "Main Dishes": [
    ["Fried Drumsticks", 15000],
    ["Fried Chicken Wings", 15000],
    ["Beef Skewers", 15000],
    ["Chicken Skewers", 15000],
    ["Juicy T-Bone Beef", 15000],
    ["Chicken Fajita", 15000],
    ["Peri Peri Fried Chicken", 15000],
    ["Crispy Chicken", 15000],
    ["Chicken Makange", 16000],
    ["Beef Makange", 16000],
    ["Beef Stir Fry", 17000]
  ],

  "Sandwiches": [
    ["Roast Beef Sandwich", 12000],
    ["Vegetarian Sandwich", 12000],
    ["Chicken Sandwich", 13000]
  ],

  "Wraps": [
    ["Vegetarian Wrap", 12000],
    ["Beef Wrap", 14000],
    ["Chicken Wrap", 14000]
  ],

  "Salads": [
    ["Beef Mango Salad", 12000],
    ["Chicken Caesar Salad", 13000],
    ["Chicken Salad", 15000],
    ["Mango Salsa Salad", 15000]
  ],

  "Waffles & Pancakes": [
    ["Classic Waffle", 8000],
    ["Nutella Waffle", 10000],
    ["Peanut Butter Waffle", 10000],
    ["Banana Nut Craze Special", 12000],
    ["Strawberry & Cream", 12000]
  ],

  "Coffee": [
    ["Espresso", 3000],
    ["Americano", 4000],
    ["Cappuccino", 5000],
    ["Cafe Latte", 5000],
    ["Hot Chocolate", 5000],
    ["Mochaccino", 7000],
    ["Iced Latte", 7000],
    ["Frappuccino", 10000]
  ],

  "Tea": [
    ["Black Tea", 3000],
    ["Hot Milk", 3000],
    ["Herbal Tea", 3000],
    ["Milk Tea", 4000],
    ["Iced Tea", 5000],
    ["Dawa Tea", 5000],
    ["Masala Tea", 5000]
  ],

  "Smoothies": [
    ["Peanut Butter", 7000],
    ["Banana", 7000],
    ["Avocado", 7000],
    ["Detox", 8000],
    ["Green", 8000],
    ["Mixed Fruits", 8000]
  ],

  "Milkshakes": [
    ["Vanilla", 8000],
    ["Strawberry", 8000],
    ["Espresso", 8000],
    ["Chocolate", 8000],
    ["Banana", 8000],
    ["Tende", 8000]
  ],

  "Mocktails": [
    ["Mojito", 8000],
    ["Virgin Strawberry Daiquiri", 8000],
    ["Easy Passionfruit Sparkles", 8000],
    ["Sunrise Mocktail", 8000],
    ["Blue Lagoon", 8000],
    ["Pinacolada", 8000]
  ],

  "Refreshers": [
    ["Seasonal Juice", 5000],
    ["Mix Juice", 5000],
    ["Carrot Juice", 5000],
    ["Orange Juice", 7000],
    ["Mint Lemonade", 7000],
    ["Mineral Water", 1000],
    ["Soda", 2000]
  ],

  "Top It Up": [
    ["Extra Toast", 2000],
    ["Plain Crispy Chips", 3000],
    ["Onion Rings", 3000],
    ["Mixed Steamed Veggies", 4000],
    ["Extra Cheese", 4000],
    ["Chips Omelette — Classic Zege Edition", 7000]
  ],

  "Desserts": [
    ["Vanilla Ice Cream", 5000],
    ["Chocolate Ice Cream", 5000],
    ["Strawberry Ice Cream", 5000],
    ["Fruit Salad (Seasonal Fruit)", 5000],
    ["Fruit Salad + Ice Cream", 12000]
  ],

  "Junior Dishes": [
    ["Sweet Chicken Wings", 8000],
    ["Junior Burger", 8000],
    ["Chicken Nuggets", 8000],
    ["Chicken Lollipop", 8000]
  ]
};



/* =========================================================
   NAVIGATION
========================================================= */

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* =========================================================
   HERO CAROUSEL
========================================================= */

const heroSlides = [...document.querySelectorAll(".hero-slide")];
const heroDots = [...document.querySelectorAll(".hero-dot")];
const prevButton = document.querySelector(".hero-control-prev");
const nextButton = document.querySelector(".hero-control-next");

let currentSlide = 0;
let carouselTimer;

function showSlide(index) {
  if (!heroSlides.length) return;

  currentSlide =
    (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, i) => {
    slide.classList.toggle("is-active", i === currentSlide);
  });

  heroDots.forEach((dot, i) => {
    const active = i === currentSlide;

    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-selected", String(active));
  });
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function previousSlide() {
  showSlide(currentSlide - 1);
}

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

let carouselPaused = false;

function startCarousel() {
  clearInterval(carouselTimer);

  if (heroSlides.length > 1 && !prefersReducedMotion && !carouselPaused) {
    carouselTimer = setInterval(nextSlide, 5500);
  }
}

function pauseCarousel(paused) {
  carouselPaused = paused;
  startCarousel();
}

const heroSection = document.querySelector(".hero-carousel");

if (heroSection) {
  // Pause while the visitor is reading or interacting.
  heroSection.addEventListener("mouseenter", () => pauseCarousel(true));
  heroSection.addEventListener("mouseleave", () => pauseCarousel(false));
  heroSection.addEventListener("focusin", () => pauseCarousel(true));
  heroSection.addEventListener("focusout", () => pauseCarousel(false));

  // Swipe on touch screens.
  let touchStartX = null;

  heroSection.addEventListener("touchstart", (event) => {
    touchStartX = event.touches[0].clientX;
  }, { passive: true });

  heroSection.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;

    const deltaX = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;

    if (Math.abs(deltaX) < 45) return;

    if (deltaX < 0) {
      nextSlide();
    } else {
      previousSlide();
    }

    resetCarousel();
  }, { passive: true });

  // Arrow keys when the carousel has focus.
  heroSection.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      nextSlide();
    } else if (event.key === "ArrowLeft") {
      previousSlide();
    }
  });
}

// Don't rotate slides in a background tab.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearInterval(carouselTimer);
  } else {
    startCarousel();
  }
});

function resetCarousel() {
  startCarousel();
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    nextSlide();
    resetCarousel();
  });
}

if (prevButton) {
  prevButton.addEventListener("click", () => {
    previousSlide();
    resetCarousel();
  });
}

heroDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    resetCarousel();
  });
});

if (heroSlides.length) {
  showSlide(0);
  startCarousel();
}


/* =========================================================
   MENU DISPLAY
========================================================= */

const menuTabs = document.querySelector("#menu-tabs");
const menuGrid = document.querySelector("#menu-grid");

const categories = Object.keys(menuData);



/* MENU IMAGE DIRECTORY */

const menuImages = {
  "breakfast-easy-breakfast": "easy-breakfast.jpg",
  "breakfast-egg-avo-smash-toast": "egg-avo-toast.jpg",
  "breakfast-spanish-omelette": "spanish-omelette.jpg",
  "breakfast-healthy-breakfast": "healthy-breakfast.jpg",

  "burgers-veggie-burger": "veggie-burger.jpg",
  "burgers-chicken-mozzarella-burger": "chicken-mozzarella-burger.jpg",
  "burgers-classic-cheese-beef-burger": "beef-burger.jpg",

  "pasta-spaghetti-bolognese": "spaghetti-bolognese.jpg",
  "pasta-vegan-pasta": "vegan-pasta.jpg",
  "pasta-chicken-alfredo-pasta": "chicken-alfredo-pasta.jpg",

  "main-dishes-fried-drumsticks": "fried-drumsticks.jpg",
  "main-dishes-fried-chicken-wings": "fried-chicken-wings.jpg",
  "main-dishes-beef-skewers": "beef-skewers.jpg",
  "main-dishes-chicken-skewers": "chicken-skewers.jpg",
  "main-dishes-juicy-t-bone-beef": "juicy-t-bone-beef.jpg",
  "main-dishes-chicken-fajita": "chicken-fajita.jpg",
  "main-dishes-peri-peri-fried-chicken": "peri-peri-fried-chicken.jpg",
  "main-dishes-crispy-chicken": "crispy-chicken.jpg",
  "main-dishes-chicken-makange": "chicken-makange.jpg",
  "main-dishes-beef-makange": "beef-makange.jpg",
  "main-dishes-beef-stir-fry": "beef-stir-fry.jpg",

  "sandwiches-roast-beef-sandwich": "roast-beef-sandwich.jpg",
  "sandwiches-vegetarian-sandwich": "vegetarian-sandwich.jpg",
  "sandwiches-chicken-sandwich": "chicken-sandwich.jpg",

  "wraps-vegetarian-wrap": "vegetarian-wrap.jpg",
  "wraps-beef-wrap": "beef-wrap.jpg",
  "wraps-chicken-wrap": "chicken-wrap.jpg",

  "salads-beef-mango-salad": "beef-mango-salad.jpg",
  "salads-chicken-caesar-salad": "chicken-caesar.jpg",
  "salads-chicken-salad": "chicken-salad.jpg",
  "salads-mango-salsa-salad": "mango-salsa-salad.jpg",

  "waffles-pancakes-classic-waffle": "classic-waffle.jpg",
  "waffles-pancakes-nutella-waffle": "nutella-waffle.jpg",
  "waffles-pancakes-peanut-butter-waffle": "peanut-butter-waffle.jpg",
  "waffles-pancakes-banana-nut-craze-special": "banana-nut-craze-special.jpg",
  "waffles-pancakes-strawberry-cream": "strawberry-and-cream.jpg",

  "coffee-espresso": "espresso.jpg",
  "coffee-cappuccino": "cappuccino.jpg",
  "coffee-cafe-latte": "cafe-latte.jpg",
  "coffee-hot-chocolate": "hot-chocolate.jpg",

  "tea-herbal-tea": "herbal-tea.jpg",

  "smoothies-green": "green-smoothie.jpg",

  "milkshakes-vanilla": "vanilla-milkshake.jpg",
  "milkshakes-strawberry": "strawberry-milkshake.jpg",
  "milkshakes-chocolate": "chocolate-milkshake.jpg",

  "mocktails-mojito": "mojito.jpg",

  "refreshers-orange-juice": "orange-juice.jpg",

  "desserts-fruit-salad-seasonal-fruit-": "fruit-salad.jpg",

  "junior-dishes-sweet-chicken-wings": "sweet-chicken-wings.jpg",
  "junior-dishes-chicken-nuggets": "chicken-nuggets.jpg"
};


/* VISUAL MENU CARDS */

function menuItemId(category, name) {
  return `${category}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
}

function menuTags(category, name) {
  const tags = [];

  if (/veg|vegan|vegetarian/i.test(name)) {
    tags.push(["veg", "🌱 Veg"]);
  }

  if (category === "Junior Dishes") {
    tags.push(["kids", "🧒 Kids"]);
  }

  return tags
    .map(([type, label]) =>
      `<span class="menu-tag menu-tag-${type}">${label}</span>`
    )
    .join("");
}

function menuCardHTML(category, name, price) {
  const id = menuItemId(category, name);
  const image = menuImages[id];

  const imageHTML = image ? `
        <button
          type="button"
          class="menu-image-button"
          data-zoom-item="${id}"
          aria-label="View larger photo of ${name}"
        >
          <img
            class="menu-food-image"
            src="images/menu/${image}"
            alt="Illustrative image of ${name}"
            loading="lazy"
            decoding="async"
            width="1200"
            height="900"
            onerror="this.closest('button').remove()"
          >
        </button>
      ` : "";

  return `
        <article class="menu-item enhanced-menu-card" data-item-id="${id}">

          ${imageHTML}

          <div class="menu-card-content">

            <span class="menu-category-label">
              ${category} ${menuTags(category, name)}
            </span>

            <h3>${name}</h3>

            <div class="menu-card-footer">

              <span class="menu-price">
                ${formatTZS(price)}
              </span>

              <button
                type="button"
                class="menu-add-button"
                data-menu-add="${id}"
                aria-label="Add ${name} to order"
              >
                + Add
              </button>

            </div>

          </div>

        </article>
      `;
}

let activeCategory = categories[0];

function renderMenu(category) {
  if (!menuGrid || !menuData[category]) return;

  activeCategory = category;

  menuGrid.innerHTML = menuData[category]
    .map(([name, price]) => menuCardHTML(category, name, price))
    .join("");
}

function searchMenu(query) {
  if (!menuGrid) return;

  const term = query.trim().toLowerCase();

  if (!term) {
    setActiveTab(activeCategory);
    renderMenu(activeCategory);
    markItemsInCart();
    return;
  }

  setActiveTab(null);

  const results = Object.entries(menuData).flatMap(
    ([category, items]) =>
      items
        .filter(([name]) =>
          `${name} ${category}`.toLowerCase().includes(term)
        )
        .map(([name, price]) => menuCardHTML(category, name, price))
  );

  menuGrid.innerHTML = results.length
    ? results.join("")
    : `
      <div class="menu-empty">
        <p>No dishes match “${term.replace(/[<>&"]/g, "")}”.</p>
        <span>Try “chicken”, “latte” or “waffle”.</span>
      </div>
    `;

  markItemsInCart();
}

function setActiveTab(category) {
  if (!menuTabs) return;

  menuTabs.querySelectorAll(".menu-tab").forEach((tab) => {
    const active = tab.dataset.category === category;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

if (menuGrid) {
  // One listener for every "+ Add" button, however often the grid re-renders.
  menuGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-menu-add]");

    if (button) {
      addToCart(button.dataset.menuAdd, button);
    }
  });
}

const menuSearchInput = document.querySelector("#menu-search");

if (menuSearchInput) {
  menuSearchInput.addEventListener("input", () => {
    searchMenu(menuSearchInput.value);
  });
}

function renderMenuTabs() {
  if (!menuTabs) return;

  menuTabs.innerHTML = categories
    .map(
      (category, index) => `
        <button
          class="menu-tab ${index === 0 ? "is-active" : ""}"
          type="button"
          role="tab"
          aria-selected="${index === 0}"
          data-category="${category}"
        >
          ${category}
        </button>
      `
    )
    .join("");

  menuTabs.querySelectorAll(".menu-tab").forEach((button) => {
    button.addEventListener("click", () => {

      if (menuSearchInput) {
        menuSearchInput.value = "";
      }

      setActiveTab(button.dataset.category);
      renderMenu(button.dataset.category);
      markItemsInCart();
    });
  });
}

renderMenuTabs();

if (categories.length) {
  renderMenu(categories[0]);
}


/* =========================================================
   PICKUP ORDER CART
========================================================= */

let cart = [];

const orderMenuGrid = document.querySelector("#order-menu-grid");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const pickupForm = document.querySelector("#pickup-form");
const pickupStatus = document.querySelector("#pickup-status");


function allMenuItems() {
  return Object.entries(menuData).flatMap(
    ([category, items]) =>
      items.map(([name, price]) => ({
        id: menuItemId(category, name),
        category,
        // "Banana" alone is ambiguous: say "Banana Smoothie" / "Banana Milkshake".
        name: ["Smoothies", "Milkshakes"].includes(category)
          ? `${name} ${category.slice(0, -1)}`
          : name,
        price
      }))
  );
}

const orderItems = allMenuItems();


const orderSearchInput = document.querySelector("#order-search");

function orderItemHTML(item) {
  return `
        <article class="order-item">

          <div>
            <h4>${item.name}</h4>

            <div class="order-item-price">
              ${formatTZS(item.price)}
            </div>
          </div>

          <button
            class="add-to-cart"
            type="button"
            aria-label="Add ${item.name} to order"
            data-add-item="${item.id}"
          >
            +
          </button>

        </article>
      `;
}

// Items are grouped under their category so the long list is easy to scan.
function renderOrderMenu(query = "") {
  if (!orderMenuGrid) return;

  const term = query.trim().toLowerCase();

  const matches = orderItems.filter((item) =>
    `${item.name} ${item.category}`.toLowerCase().includes(term)
  );

  if (!matches.length) {
    orderMenuGrid.innerHTML = `
      <div class="menu-empty">
        <p>Nothing matches your search.</p>
        <span>Try another dish or drink.</span>
      </div>
    `;
    return;
  }

  orderMenuGrid.innerHTML = categories
    .map((category) => {
      const items = matches.filter((item) => item.category === category);

      if (!items.length) return "";

      return `
        <h4 class="order-group-title">${category}</h4>
        ${items.map(orderItemHTML).join("")}
      `;
    })
    .join("");

  markItemsInCart();
}

if (orderMenuGrid) {
  orderMenuGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-item]");

    if (button) {
      addToCart(button.dataset.addItem, button);
    }
  });
}

if (orderSearchInput) {
  orderSearchInput.addEventListener("input", () => {
    renderOrderMenu(orderSearchInput.value);
  });
}

// Show how many of each item is already in the cart on its add button.
function markItemsInCart() {
  document
    .querySelectorAll("[data-add-item], [data-menu-add]")
    .forEach((button) => {
      const id = button.dataset.addItem || button.dataset.menuAdd;
      const inCart = cart.find((cartItem) => cartItem.id === id);

      if (inCart) {
        button.dataset.count = inCart.quantity;
      } else {
        delete button.dataset.count;
      }
    });
}


function addToCart(id, sourceButton) {

  const item = orderItems.find(
    (product) => product.id === id
  );

  if (!item) return;

  const existing = cart.find(
    (cartItem) => cartItem.id === id
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...item,
      quantity: 1
    });
  }

  renderCart();

  if (sourceButton) {
    sourceButton.classList.remove("just-added");
    void sourceButton.offsetWidth;
    sourceButton.classList.add("just-added");
  }

  // Stay where the guest is browsing; a toast confirms the add instead
  // of jumping the page down to the cart.
  if (typeof window.showToast === "function") {
    window.showToast(`${item.name} added to your order`, {
      actionLabel: "View order",
      actionHref: "#order"
    });
  }
}


function changeQuantity(id, amount) {

  const item = cart.find(
    (cartItem) => cartItem.id === id
  );

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(
      (cartItem) => cartItem.id !== id
    );
  }

  renderCart();
}


function getCartTotal() {
  return cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );
}


function getCartCount() {
  return cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );
}


/* The cart is kept in this browser so a refresh doesn't lose the order. */

const CART_STORAGE_KEY = "familyBeanCart";

function saveCart() {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart.map(({ id, quantity }) => ({ id, quantity })))
    );
  } catch (error) {
    // Private browsing or storage disabled: the cart still works for this visit.
  }
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");

    if (!Array.isArray(saved)) return [];

    // Re-read names and prices from the current menu, dropping anything removed.
    return saved
      .map(({ id, quantity }) => {
        const item = orderItems.find((product) => product.id === id);
        const qty = Math.min(Math.max(parseInt(quantity, 10) || 0, 0), 99);

        return item && qty ? { ...item, quantity: qty } : null;
      })
      .filter(Boolean);
  } catch (error) {
    return [];
  }
}

const clearCartButton = document.querySelector("#clear-cart");

if (clearCartButton) {
  clearCartButton.addEventListener("click", () => {
    cart = [];
    renderCart();
  });
}

function renderCart() {

  if (!cartItems) return;

  const count = getCartCount();
  const total = getCartTotal();

  saveCart();
  markItemsInCart();

  if (clearCartButton) {
    clearCartButton.hidden = !cart.length;
  }

  document.dispatchEvent(
    new CustomEvent("cart:change", { detail: { count, total } })
  );

  if (cartCount) {
    cartCount.textContent =
      `${count} ${count === 1 ? "item" : "items"}`;
  }

  if (cartTotal) {
    cartTotal.textContent =
      formatTZS(total);
  }

  if (!cart.length) {

    cartItems.innerHTML = `
      <div class="cart-empty">

        <div class="cart-empty-icon">
          🛒
        </div>

        <h4>
          Your order is empty
        </h4>

        <p>
          Add something delicious from the menu.
        </p>

      </div>
    `;

    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">

          <div>

            <p class="cart-item-name">
              ${item.name}
            </p>

            <span class="cart-item-price">
              ${formatTZS(item.price)} each
            </span>

          </div>

          <div class="cart-item-controls">

            <button
              type="button"
              class="cart-quantity-btn"
              data-cart-action="decrease"
              data-id="${item.id}"
              aria-label="Decrease ${item.name}"
            >
              −
            </button>

            <span class="cart-quantity">
              ${item.quantity}
            </span>

            <button
              type="button"
              class="cart-quantity-btn"
              data-cart-action="increase"
              data-id="${item.id}"
              aria-label="Increase ${item.name}"
            >
              +
            </button>

          </div>

        </div>
      `
    )
    .join("");


  cartItems
    .querySelectorAll("[data-cart-action]")
    .forEach((button) => {

      button.addEventListener("click", () => {

        const amount =
          button.dataset.cartAction === "increase"
            ? 1
            : -1;

        changeQuantity(
          button.dataset.id,
          amount
        );

      });

    });
}


cart = loadCart();
renderOrderMenu();
renderCart();


/* =========================================================
   PICKUP DATE LIMITS
========================================================= */

const pickupDateInput =
  document.querySelector('[name="pickupDate"]');

const pickupTimeInput =
  document.querySelector('[name="pickupTime"]');

function getLocalDateString() {

  const date = new Date();

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

if (pickupDateInput) {
  pickupDateInput.min = getLocalDateString();
}

if (pickupTimeInput) {
  pickupTimeInput.min = "07:00";
  pickupTimeInput.max = "21:00";
}

const reservationDateInput =
  document.querySelector('#reservation-form [name="date"]');

const reservationTimeInput =
  document.querySelector('#reservation-form [name="time"]');

if (reservationDateInput) {
  reservationDateInput.min = getLocalDateString();
}

if (reservationTimeInput) {
  reservationTimeInput.min = "07:00";
  reservationTimeInput.max = "21:00";
}

/*
 * Returns an error message, or "" when the date and time work:
 * within opening hours (7:00 AM – 9:00 PM) and not in the past.
 * leadMinutes is how much notice the kitchen needs for today.
 */
function checkVisitTime(date, time, leadMinutes = 0) {
  if (!date || !time) {
    return "Please choose a date and time.";
  }

  if (date < getLocalDateString()) {
    return "Please choose today or a later date.";
  }

  if (time < "07:00" || time > "21:00") {
    return "We're open 7:00 AM – 9:00 PM. Please choose a time in those hours.";
  }

  if (date === getLocalDateString()) {
    const now = new Date();
    const [hours, minutes] = time.split(":").map(Number);
    const chosen = new Date();
    chosen.setHours(hours, minutes, 0, 0);

    if (chosen.getTime() < now.getTime() + leadMinutes * 60000) {
      return leadMinutes
        ? `Please allow at least ${leadMinutes} minutes for us to prepare your order.`
        : "That time has already passed today. Please choose a later time.";
    }
  }

  return "";
}

function setStatus(element, message, isError = false) {
  if (!element) return;

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}


/* =========================================================
   PICKUP ORDER → WHATSAPP
========================================================= */

if (pickupForm) {

  pickupForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!cart.length) {

      setStatus(
        pickupStatus,
        "Please add at least one item to your order.",
        true
      );

      document.querySelector("#order")?.scrollIntoView({
        behavior: "smooth"
      });

      return;
    }


    const formData =
      new FormData(pickupForm);

    const name =
      formData.get("pickupName");

    const phone =
      formData.get("pickupPhone");

    const pickupDate =
      formData.get("pickupDate");

    const pickupTime =
      formData.get("pickupTime");

    const timeError =
      checkVisitTime(pickupDate, pickupTime, 20);

    if (timeError) {
      setStatus(pickupStatus, timeError, true);
      return;
    }

    const specialRequest =
      formData.get("pickupRequest") || "None";


    const itemsText = cart
      .map(
        (item) =>
          `${item.quantity} × ${item.name} — ${formatTZS(
            item.price * item.quantity
          )}`
      )
      .join("\n");


    const total =
      getCartTotal();


    const message = `
☕ *THE FAMILY BEAN CAFE*
*PICKUP ORDER REQUEST*

👤 Customer: ${name}
📞 Phone: ${phone}

📅 Pickup Date: ${pickupDate}
🕐 Pickup Time: ${pickupTime}

*ORDER:*
${itemsText}

💰 *TOTAL: ${formatTZS(total)}*

📝 Special Instructions:
${specialRequest}

Please confirm availability of this pickup order.

Relax! We make your day.
`.trim();


    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


    setStatus(
      pickupStatus,
      "Opening WhatsApp with your order..."
    );


    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

  });

}


/* =========================================================
   RESERVATION → WHATSAPP
========================================================= */

const reservationForm =
  document.querySelector("#reservation-form");

const reservationStatus =
  document.querySelector("#reservation-status");


if (reservationForm) {

  reservationForm.addEventListener(
    "submit",
    (event) => {

      event.preventDefault();

      const formData =
        new FormData(reservationForm);

      const name =
        formData.get("name");

      const phone =
        formData.get("phone");

      const date =
        formData.get("date");

      const time =
        formData.get("time");

      const guests =
        formData.get("guests");

      const request =
        formData.get("request") || "None";

      const timeError =
        checkVisitTime(date, time);

      if (timeError) {
        setStatus(reservationStatus, timeError, true);
        return;
      }

      const message = `
☕ *THE FAMILY BEAN CAFE*
*TABLE RESERVATION REQUEST*

👤 Name: ${name}
📞 Phone: ${phone}

📅 Date: ${date}
🕐 Time: ${time}
👥 Guests: ${guests}

📝 Special Request:
${request}

Please confirm my reservation.

Relax! We make your day.
`.trim();


      const whatsappUrl =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


      setStatus(
        reservationStatus,
        "Opening WhatsApp with your reservation..."
      );


      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
      );

    }
  );

}


/* =========================================================
   FOOTER YEAR
========================================================= */

const yearElement =
  document.querySelector("#year");

if (yearElement) {
  yearElement.textContent =
    new Date().getFullYear();
}
