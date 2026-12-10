/* =========================================================
   THE FAMILY BEAN CAFE — SITE ENHANCEMENTS
   Live open/closed status, toasts, photo lightbox,
   floating cart & WhatsApp buttons, active navigation
   and gentle scroll animations.
   Loaded after script.js (uses addToCart and orderItems).
========================================================= */

(() => {
  const CAFE_TIME_ZONE = "Africa/Dar_es_Salaam";
  const OPEN_MINUTES = 7 * 60;   // 7:00 AM
  const CLOSE_MINUTES = 21 * 60; // 9:00 PM

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* -------------------------------------------------------
     OPEN NOW / CLOSED (always in Dar es Salaam time)
  ------------------------------------------------------- */

  function minutesNowInDar() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: CAFE_TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());

    const hour = Number(parts.find((part) => part.type === "hour").value);
    const minute = Number(parts.find((part) => part.type === "minute").value);

    return hour * 60 + minute;
  }

  function updateOpenStatus() {
    const now = minutesNowInDar();
    const isOpen = now >= OPEN_MINUTES && now < CLOSE_MINUTES;
    const minutesLeft = CLOSE_MINUTES - now;

    let label;

    if (isOpen && minutesLeft <= 60) {
      label = `Open now · closes in ${minutesLeft} min`;
    } else if (isOpen) {
      label = "Open now · until 9:00 PM";
    } else {
      label = "Closed now · opens 7:00 AM";
    }

    document.querySelectorAll("[data-open-status]").forEach((element) => {
      element.textContent = label;
      element.classList.toggle("is-open", isOpen);
      element.classList.toggle("is-closed", !isOpen);
    });
  }

  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);


  /* -------------------------------------------------------
     TOASTS
  ------------------------------------------------------- */

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);

  let toastTimer;

  window.showToast = (message, options = {}) => {
    toast.innerHTML = "";
    toast.classList.remove("has-cup");

    // A pouring coffee cup (coffee-pour.js) leads "added to your order" toasts.
    if (options.cup && typeof window.makeCoffeeCup === "function") {
      toast.appendChild(window.makeCoffeeCup());
      toast.classList.add("has-cup");
    }

    const text = document.createElement("span");
    text.textContent = message;
    toast.appendChild(text);

    if (options.actionLabel && options.actionHref) {
      const action = document.createElement("a");
      action.href = options.actionHref;
      action.textContent = options.actionLabel;
      action.className = "toast-action";

      if (options.actionOpensCart) {
        action.setAttribute("data-open-cart", "");
      }

      toast.appendChild(action);
    }

    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3600);
  };


  /* -------------------------------------------------------
     PHOTO LIGHTBOX (menu photos and gallery)
  ------------------------------------------------------- */

  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxTitle = document.querySelector("#lightbox-title");
  const lightboxPrice = document.querySelector("#lightbox-price");
  const lightboxAdd = document.querySelector("#lightbox-add");
  const lightboxClose = document.querySelector("#lightbox-close");

  function openLightbox({ src, alt, title, price, itemId }) {
    if (!lightbox || typeof lightbox.showModal !== "function") return;

    lightboxImage.src = src;
    lightboxImage.alt = alt || title || "";
    lightboxTitle.textContent = title || "";
    lightboxPrice.textContent = price || "";

    lightboxAdd.hidden = !itemId;
    lightboxAdd.dataset.itemId = itemId || "";

    lightbox.showModal();
  }

  if (lightbox) {
    lightboxClose?.addEventListener("click", () => lightbox.close());

    // Click on the dark backdrop closes it.
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });

    lightboxAdd?.addEventListener("click", () => {
      if (lightboxAdd.dataset.itemId && typeof addToCart === "function") {
        addToCart(lightboxAdd.dataset.itemId);
        lightbox.close();
      }
    });
  }

  document.addEventListener("click", (event) => {
    const menuPhoto = event.target.closest("[data-zoom-item]");

    if (menuPhoto) {
      const card = menuPhoto.closest(".enhanced-menu-card");
      const image = menuPhoto.querySelector("img");

      openLightbox({
        src: image?.src,
        alt: image?.alt,
        title: card?.querySelector("h3")?.textContent.trim(),
        price: card?.querySelector(".menu-price")?.textContent.trim(),
        itemId: menuPhoto.dataset.zoomItem
      });
      return;
    }

    const galleryPhoto = event.target.closest("[data-gallery-item]");

    if (galleryPhoto) {
      const image = galleryPhoto.querySelector("img");
      const itemId = galleryPhoto.dataset.galleryItem;

      // Name and price come from the menu data in script.js, so they stay current.
      const item = typeof orderItems !== "undefined"
        ? orderItems.find((product) => product.id === itemId)
        : null;

      openLightbox({
        src: image?.src,
        alt: image?.alt,
        title: item ? item.name : image?.alt,
        price: item && typeof formatTZS === "function" ? formatTZS(item.price) : "",
        itemId: item ? itemId : ""
      });
    }
  });


  /* -------------------------------------------------------
     PICKUP CART DRAWER
     Opened by anything marked data-open-cart (header cart,
     floating bar, mobile bar, toasts) or by a #order link.
  ------------------------------------------------------- */

  const cartDrawer = document.querySelector("#cart-drawer");

  function openCart() {
    if (!cartDrawer || cartDrawer.open) return;

    if (lightbox?.open) lightbox.close();

    cartDrawer.showModal();
    document.body.classList.add("cart-is-open");
    updateFloatingCart();
  }

  function closeCart() {
    if (cartDrawer?.open) cartDrawer.close();
  }

  window.openCart = openCart;

  if (cartDrawer) {
    cartDrawer.addEventListener("close", () => {
      document.body.classList.remove("cart-is-open");
      updateFloatingCart();
    });

    // Click on the dimmed area beside the drawer closes it.
    cartDrawer.addEventListener("click", (event) => {
      if (event.target === cartDrawer) closeCart();
    });
  }

  document.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-open-cart], a[href='#order']");

    if (opener) {
      event.preventDefault();
      toast.classList.remove("is-visible");
      openCart();
      return;
    }

    // "Browse the menu" inside the drawer: close it, then let the link scroll.
    if (event.target.closest("[data-close-cart]")) {
      closeCart();
    }
  });

  // Old links and bookmarks to #order still open the cart.
  if (location.hash === "#order") {
    openCart();
  }


  /* -------------------------------------------------------
     CART COUNTS, FLOATING CART BAR & BACK TO TOP
  ------------------------------------------------------- */

  const floatingCart = document.querySelector("#floating-cart");
  const floatingCartCount = document.querySelector("#floating-cart-count");
  const floatingCartTotal = document.querySelector("#floating-cart-total");
  const backToTop = document.querySelector("#back-to-top");

  let cartItemCount = 0;

  function updateFloatingCart() {
    if (!floatingCart) return;

    floatingCart.classList.toggle(
      "is-visible",
      cartItemCount > 0 && !cartDrawer?.open
    );
  }

  function showCartTotals(count, total) {
    cartItemCount = count;

    if (floatingCartCount) floatingCartCount.textContent = count;
    if (floatingCartTotal) {
      floatingCartTotal.textContent = `TZS ${Number(total).toLocaleString("en-TZ")}`;
    }

    document.querySelectorAll("[data-cart-count]").forEach((badge) => {
      badge.textContent = count;
      badge.hidden = count === 0;
    });

    updateFloatingCart();
  }

  document.addEventListener("cart:change", (event) => {
    const { count, total } = event.detail;
    const grew = count > cartItemCount;

    showCartTotals(count, total);

    if (grew) {
      document
        .querySelectorAll(".floating-cart, .header-cart, .mobile-bar [data-open-cart]")
        .forEach((element) => {
          element.classList.remove("bump");
          void element.offsetWidth;
          element.classList.add("bump");
        });
    }
  });

  // script.js renders the cart before this file loads, so read it once here.
  if (typeof getCartCount === "function" && typeof getCartTotal === "function") {
    showCartTotals(getCartCount(), getCartTotal());
  }

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });


  /* -------------------------------------------------------
     HEADER SHADOW + BACK-TO-TOP VISIBILITY
  ------------------------------------------------------- */

  const header = document.querySelector(".site-header");

  function onScroll() {
    const scrolled = window.scrollY > 12;
    header?.classList.toggle("is-scrolled", scrolled);
    backToTop?.classList.toggle("is-visible", window.scrollY > 900);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();


  /* -------------------------------------------------------
     HIGHLIGHT THE CURRENT SECTION IN THE NAV
  ------------------------------------------------------- */

  const navLinks = [...document.querySelectorAll("#site-nav a[href^='#']")];

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-current", active);

            if (active) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }


  /* -------------------------------------------------------
     REVEAL SECTIONS AS THEY SCROLL INTO VIEW
  ------------------------------------------------------- */

  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".section .section-heading, .section .split > div, .feature-grid > div, " +
      ".contact-grid > div, .gallery-grid > *, .pickup-steps > li, " +
      ".menu-order-cta, .visit-map"
    );

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((target, index) => {
      target.classList.add("reveal");
      target.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
      revealObserver.observe(target);
    });
  }
})();
