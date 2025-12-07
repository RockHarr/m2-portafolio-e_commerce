"use strict";

// Mantiene el año actualizado en el footer
function setCurrentYear() {
  const yearSpan = document.getElementById("current-year");
  if (!yearSpan) return;

  const currentYear = new Date().getFullYear();
  yearSpan.textContent = currentYear;
  console.log("[app] Año actualizado:", currentYear);
}

// Hero: botón que hace scroll al catálogo
function initHero() {
  const btnVerCatalogo = document.querySelector("[data-js='ver-catalogo']");
  const btnVerComoFunciona = document.querySelector("[data-js='ver-como-funciona']");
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

// Filtros del catálogo (por ahora solo loguea)
function initCatalogFilters() {
  const filtroTipo = document.getElementById("filtro-tipo");
  if (!filtroTipo) return;

  filtroTipo.addEventListener("change", () => {
    console.log("[catalogo] Filtro cambiado a:", filtroTipo.value);
    // Más adelante: aquí se puede filtrar por data-product-type
  });
}

// Validación simple del formulario de contacto
function initContactForm() {
  const form = document.querySelector("[data-js='contact-form']");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombreInput = form.querySelector("#nombre");
    const emailInput = form.querySelector("#email");
    const mensajeInput = form.querySelector("#mensaje");

    let hasError = false;

    form.querySelectorAll(".input-group").forEach((group) => {
      group.classList.remove("input-group--error");
    });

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
      return;
    }

    console.log("[contacto] Formulario enviado (simulado)", {
      nombre: nombreInput.value,
      email: emailInput.value,
      mensaje: mensajeInput.value,
    });

    form.reset();
  });
}

// Inicialización general
document.addEventListener("DOMContentLoaded", () => {
  console.log("[app] Iniciando aplicación e-commerce frontend…");
  setCurrentYear();
  initHero();
  initCatalogFilters();
  initContactForm();
});
