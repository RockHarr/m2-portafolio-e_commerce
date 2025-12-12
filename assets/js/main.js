"use strict";

/**
 * Mantiene el año actualizado en el footer.
 */
function setCurrentYear() {
  const yearSpan = document.getElementById("current-year");
  if (!yearSpan) return;

  const currentYear = new Date().getFullYear();
  yearSpan.textContent = currentYear;
  console.log("[app] Año actualizado:", currentYear);
}

/**
 * Hero: botones que hacen scroll suave a secciones clave.
 */
function initHero() {
  const btnVerCatalogo = document.querySelector("[data-js='ver-catalogo']");
  const btnVerComoFunciona = document.querySelector(
    "[data-js='ver-como-funciona']"
  );
  const seccionCatalogo = document.getElementById("catalogo");
  const seccionComoFunciona = document.getElementById("como-funciona");

  if (btnVerCatalogo && seccionCatalogo) {
    btnVerCatalogo.addEventListener("click", () => {
      seccionCatalogo.scrollIntoView({ behavior: "smooth" });
      console.log("[hero] Scroll a catálogo");
    });
  }

  if (btnVerComoFunciona && seccionComoFunciona) {
    btnVerComoFunciona.addEventListener("click", () => {
      seccionComoFunciona.scrollIntoView({ behavior: "smooth" });
      console.log("[hero] Scroll a cómo funciona");
    });
  }
}

/**
 * Formulario de contacto: validación simple + feedback amable.
 */
function initContactForm() {
  const form = document.querySelector("[data-js='contact-form']");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombreInput = form.querySelector("#nombre");
    const emailInput = form.querySelector("#email");
    const mensajeInput = form.querySelector("#mensaje");

    let hasError = false;

    // Limpia estados de error previos
    form.querySelectorAll(".input-group").forEach((group) => {
      group.classList.remove("input-group--error");
    });

    // Validaciones básicas
    if (!nombreInput.value.trim()) {
      nombreInput.closest(".input-group").classList.add("input-group--error");
      hasError = true;
    }

    if (!emailInput.value.trim()) {
      emailInput.closest(".input-group").classList.add("input-group--error");
      hasError = true;
    }

    if (!mensajeInput.value.trim()) {
      mensajeInput.closest(".input-group").classList.add("input-group--error");
      hasError = true;
    }

    if (hasError) {
      console.warn("[contacto] Error de validación en formulario");
      if (window.Toast) window.Toast.show("Revisa los campos marcados en rojo.", "error");
      return;
    }

    // Envío simulado
    console.info("[contacto] Formulario enviado (simulado)", {
      nombre: nombreInput.value,
      email: emailInput.value,
      mensaje: mensajeInput.value,
    });

    if (window.Toast) window.Toast.show("Mensaje enviado (simulado). ¡Gracias!", "success");

    form.reset();
  });
}

// --- Carrito muy simple en memoria ---
function initCart() {
  const cartToggleBtn = document.querySelector("[data-js='cart-toggle']");
  const cartCloseBtn = document.querySelector("[data-js='cart-close']");
  const cartPanel = document.querySelector("[data-js='cart-panel']");
  const cartCount = document.querySelector("[data-js='cart-count']");
  const cartItemsContainer = document.querySelector("[data-js='cart-items']");
  const cartTotalEl = document.querySelector("[data-js='cart-total']");

  if (!cartPanel || !cartToggleBtn || !cartCount) {
    console.warn("[cart] Elementos del carrito no encontrados, se omite initCart.");
    return;
  }

  /** Estado mínimo del carrito */
  const cartState = {
    items: [], // { id, name, price, qty } (estructura del ítem)
  };

  function openCart() {
    cartPanel.classList.add("cart-panel--open");
    cartPanel.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    cartPanel.classList.remove("cart-panel--open");
    cartPanel.setAttribute("aria-hidden", "true");
  }

  function findItemIndex(id) {
    return cartState.items.findIndex((item) => item.id === id);
  }

  function addItem(id, name, price) {
    if (!id || !name) {
      console.warn("[cart] Falta id o name.");
      return;
    }

    const index = findItemIndex(id);

    if (index === -1) {
      cartState.items.push({ id, name, price, qty: 1 });
    } else {
      cartState.items[index].qty += 1;
    }

    console.log("[cart] Estado del carrito:", cartState.items);
    updateCartUI();
    if (window.Toast) window.Toast.show(`Agregado: ${name}`, "success");

    // Opcional: abrir carrito al agregar
    // openCart();
  }

  function updateCartUI() {
    // Total ítems
    const totalQty = cartState.items.reduce((acc, item) => acc + item.qty, 0);
    cartCount.textContent = totalQty;

    // Total $$
    const totalPrice = cartState.items.reduce(
      (acc, item) => acc + item.price * item.qty,
      0
    );
    cartTotalEl.textContent = totalPrice.toLocaleString("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    });

    // Render items
    cartItemsContainer.innerHTML = "";

    if (cartState.items.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="cart-panel__empty">Todavía no hay humo en tu carrito.</p>';
      return;
    }

    cartState.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-panel__item";
      row.innerHTML = `
        <div class="cart-panel__item-main">
          <p class="cart-panel__item-name">${item.name}</p>
          <p class="cart-panel__item-meta">
            ${item.qty} × ${item.price.toLocaleString("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
      })}
          </p>
        </div>
      `;
      cartItemsContainer.appendChild(row);
    });
  }

  // Listeners UI
  cartToggleBtn.addEventListener("click", () => {
    const isOpen = cartPanel.classList.contains("cart-panel--open");
    if (isOpen) {
      closeCart();
    } else {
      openCart();
    }
  });

  if (cartCloseBtn) {
    cartCloseBtn.addEventListener("click", closeCart);
  }

  // Escuchar evento custom desde catalog.js
  document.addEventListener("cart:add", (e) => {
    const { id, name, price } = e.detail;
    addItem(id, name, price);
  });
}

// Inicialización general
document.addEventListener("DOMContentLoaded", () => {
  console.log("[app] Iniciando aplicación e-commerce frontend…");

  // Inicializar Toast si existe
  if (window.Toast) window.Toast.init();

  setCurrentYear();
  initHero();
  initContactForm();
  initCart();
});

