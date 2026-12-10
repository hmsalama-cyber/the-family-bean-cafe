/* =========================================================
   THE FAMILY BEAN CAFE — COFFEE POUR
   Every cart icon is a coffee cup. Its level rises with the
   number of items in the order, and each time something is
   added, coffee pours in and steam rises.
   Any element with data-coffee-cup becomes a cup.
   Loaded after script.js and enhancements.js.
========================================================= */

(() => {
  const FULL_AT = 6;        // items needed for a full cup
  const POUR_MS = 1700;     // matches the CSS pour animation

  let cupId = 0;

  function cupLevel(count) {
    if (count <= 0) return 0;
    return Math.min(0.25 + (0.75 * (count - 1)) / (FULL_AT - 1), 1);
  }

  function cupSVG() {
    const clip = `coffee-cup-clip-${++cupId}`;

    return `
      <svg class="coffee-cup-svg" viewBox="0 0 40 40" focusable="false" aria-hidden="true">
        <defs>
          <clipPath id="${clip}">
            <path d="M8.5 15h20l-2.1 16.2a4 4 0 0 1-4 3.5h-7.8a4 4 0 0 1-4-3.5z"/>
          </clipPath>
        </defs>

        <g class="cup-steam" fill="none" stroke-linecap="round">
          <path d="M14 11c-1.6-1.8 1.6-3.2 0-5"/>
          <path d="M18.5 11c-1.6-1.8 1.6-3.2 0-5"/>
          <path d="M23 11c-1.6-1.8 1.6-3.2 0-5"/>
        </g>

        <rect class="cup-stream" x="17.2" y="-4" width="2.6" height="38" rx="1.3"/>

        <g clip-path="url(#${clip})">
          <g class="cup-coffee">
            <path class="cup-coffee-liquid" d="M4 16 q3.6 -1.6 7.2 0 t7.2 0 t7.2 0 t7.2 0 V40 H4z"/>
            <path class="cup-crema" fill="none" d="M4 16 q3.6 -1.6 7.2 0 t7.2 0 t7.2 0 t7.2 0"/>
            <ellipse class="cup-splash" cx="18.5" cy="16" rx="3.5" ry="1.4"/>
          </g>
        </g>

        <path class="cup-body" fill="none" d="M8.5 15h20l-2.1 16.2a4 4 0 0 1-4 3.5h-7.8a4 4 0 0 1-4-3.5z"/>
        <path class="cup-handle" fill="none" d="M28 18.5h2.2a3.8 3.8 0 0 1 0 7.6h-3.1"/>
        <path class="cup-saucer" fill="none" stroke-linecap="round" d="M6 37.2h25"/>
      </svg>
    `;
  }

  // Turn every [data-coffee-cup] into a cup (including ones added later).
  function ensureCups() {
    document.querySelectorAll("[data-coffee-cup]").forEach((element) => {
      if (!element.querySelector(".coffee-cup-svg")) {
        element.classList.add("coffee-cup");
        element.innerHTML = cupSVG();
      }
    });

    return [...document.querySelectorAll("[data-coffee-cup]")];
  }

  function setLevel(cups, count) {
    cups.forEach((cup) => {
      cup.style.setProperty("--fill", cupLevel(count));
      cup.classList.toggle("has-coffee", count > 0);
    });
  }

  function pour(cups) {
    cups.forEach((cup) => {
      cup.classList.remove("is-pouring");
      void cup.getBoundingClientRect();
      cup.classList.add("is-pouring");

      clearTimeout(cup._pourTimer);
      cup._pourTimer = setTimeout(
        () => cup.classList.remove("is-pouring"),
        POUR_MS
      );
    });
  }

  let lastCount = typeof getCartCount === "function" ? getCartCount() : 0;
  let previousCount = lastCount;

  setLevel(ensureCups(), lastCount);

  document.addEventListener("cart:change", (event) => {
    const count = event.detail.count;
    const grew = count > lastCount;

    previousCount = lastCount;
    lastCount = count;

    // Run once the cart has finished re-rendering (it may add an empty-cart
    // cup). The toast cup animates itself, so leave it out.
    queueMicrotask(() => {
      const cups = ensureCups().filter((cup) => !cup.closest(".toast"));

      if (grew) {
        pour(cups);
      }

      setLevel(cups, count);
    });
  });

  /*
   * A fresh cup for the "added to your order" toast: it starts at the
   * previous level and pours up to the new one, so every add gets a pour
   * wherever the guest is on the page.
   */
  window.makeCoffeeCup = () => {
    const cup = document.createElement("span");
    cup.setAttribute("data-coffee-cup", "");
    cup.setAttribute("aria-hidden", "true");
    cup.classList.add("coffee-cup");
    cup.innerHTML = cupSVG();
    cup.style.setProperty("--fill", cupLevel(previousCount));
    cup.classList.toggle("has-coffee", previousCount > 0);

    // Next frame: rise to the new level while the stream pours.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setLevel([cup], lastCount);
        pour([cup]);
      });
    });

    return cup;
  };
})();
