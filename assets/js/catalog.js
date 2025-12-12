"use strict";

/**
 * Datos Mock de Productos (Humo)
 */
const productsMock = [
    {
        id: "HUM-NEON-LIMA-01",
        name: "Humo Neón Lima",
        price: 8990,
        color: "Neón",
        aroma: "Cítrico",
        intensity: "Media",
        format: "Spray",
        collection: "Cyber",
        edition: "Estándar",
        stock: 24,
        description: "Energía limpia con brillo neón. Para moods rápidos.",
        image: "assets/img/products/humo-neon-lima.png"
    },
    {
        id: "HUM-BOSQUE-UMEDO-02",
        name: "Humo Bosque Húmedo",
        price: 10990,
        color: "Oscuro",
        aroma: "Bosque",
        intensity: "Suave",
        format: "Frasco",
        collection: "Bosque",
        edition: "Estándar",
        stock: 18,
        description: "Verde profundo y calma. Coleccionable clásico.",
        image: "assets/img/products/humo-bosque-humedo.png"
    },
    {
        id: "HUM-RETRO-VHS-03",
        name: "Humo Retro VHS",
        price: 12990,
        color: "Iridiscente",
        aroma: "Dulce",
        intensity: "Media",
        format: "Frasco",
        collection: "Retro",
        edition: "Seasonal",
        stock: 10,
        description: "Nostalgia visual con un dulce suave. Edición de temporada.",
        image: "assets/img/products/humo-retro-vhs.png"
    },
    {
        id: "HUM-ATARD-ROSA-04",
        name: "Humo Atardecer Rosa",
        price: 9990,
        color: "Pastel",
        aroma: "Océano",
        intensity: "Suave",
        format: "Spray",
        collection: "Atardecer",
        edition: "Estándar",
        stock: 30,
        description: "Rosa pastel y brisa marina. Para bajar revoluciones.",
        image: "assets/img/products/humo-atardecer-rosa.png"
    },
    {
        id: "HUM-CAFE-NOIR-05",
        name: "Humo Café Noir",
        price: 14990,
        color: "Oscuro",
        aroma: "Café",
        intensity: "Intensa",
        format: "Frasco",
        collection: "Noir",
        edition: "Limited",
        stock: 6,
        description: "Oscuro, denso y premium. Numerado, para vitrina.",
        image: "assets/img/products/humo-cafe-noir.png"
    },
    {
        id: "HUM-LLUVIA-AZUL-06",
        name: "Humo Lluvia Azul",
        price: 10990,
        color: "Pastel",
        aroma: "Lluvia",
        intensity: "Media",
        format: "Frasco",
        collection: "Clima",
        edition: "Estándar",
        stock: 16,
        description: "Azul suave, sensación de lluvia fina. Mood concentración.",
        image: "assets/img/products/humo-lluvia-azul.png"
    },
    {
        id: "HUM-FIESTA-NEON-PACK-07",
        name: "Pack Fiesta Neón",
        price: 24990,
        color: "Neón",
        aroma: "Cítrico",
        intensity: "Intensa",
        format: "Pack",
        collection: "Cyber",
        edition: "Seasonal",
        stock: 8,
        description: "3 humos neón listos para regalar. Temporada limitada.",
        image: "assets/img/products/pack-fiesta-neon.png"
    },
    {
        id: "HUM-VAINILLA-NUBE-08",
        name: "Humo Nube Vainilla",
        price: 9990,
        color: "Pastel",
        aroma: "Vainilla",
        intensity: "Suave",
        format: "Frasco",
        collection: "Nube",
        edition: "Estándar",
        stock: 22,
        description: "Suave, cálido y coleccionable. El entry-level perfecto.",
        image: "assets/img/products/humo-nube-vainilla.png"
    },
    {
        id: "HUM-PINO-ALTO-09",
        name: "Humo Pino Alto",
        price: 11990,
        color: "Oscuro",
        aroma: "Bosque",
        intensity: "Media",
        format: "Spray",
        collection: "Bosque",
        edition: "Estándar",
        stock: 14,
        description: "Bosque nítido con salida fresca. Ideal para ritual rápido.",
        image: "assets/img/products/humo-pino-alto.png"
    },
    {
        id: "HUM-HOLO-MINT-10",
        name: "Humo Holográfico Mint",
        price: 15990,
        color: "Iridiscente",
        aroma: "Cítrico",
        intensity: "Media",
        format: "Frasco",
        collection: "Cyber",
        edition: "Limited",
        stock: 5,
        description: "Iridescente premium, aroma mint-cítrico. Edición numerada.",
        image: "assets/img/products/humo-holo-mint.png"
    }
];

/**
 * Estado global del catálogo
 */
const catalogState = {
    products: productsMock,
    filters: {
        color: "all",
        aroma: "all",
        intensity: "all",
        format: "all",
        edition: "all"
    }
};

/**
 * Renderiza una tarjeta de producto
 */
function createProductCard(product) {
    const isOutOfStock = product.stock === 0;
    const badge = product.edition !== "Estándar" ? `<span class="product-card__badge product-card__badge--${product.edition.toLowerCase()}">${product.edition}</span>` : "";

    // Chips de atributos
    const chips = `
    <div class="product-card__chips">
      <span class="chip chip--color">${product.color}</span>
      <span class="chip chip--intensity">${product.intensity}</span>
    </div>
  `;

    return `
    <article class="product-card" data-product-id="${product.id}" data-product-name="${product.name}" data-product-price="${product.price}">
    <div class="product-card__image-wrapper">
        <img 
          src="${product.image}" 
          alt="${product.name}" 
          class="product-card__image" 
          loading="lazy"
          width="300" 
          height="300"
        >
        ${badge}
      </div>
      
      <div class="product-card__content">
        <h3 class="product-card__title">${product.name}</h3>
        ${chips}
        <p class="product-card__description">${product.description}</p>
        
        <div class="product-card__footer">
          <p class="product-card__price">
            ${product.price.toLocaleString("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 })}
          </p>
          <button 
            class="btn btn--primary product-card__cta" 
            type="button" 
            data-js="add-to-cart"
            ${isOutOfStock ? "disabled" : ""}
          >
            ${isOutOfStock ? "Sin Stock" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Renderiza el catálogo completo
 */
function renderCatalog(products) {
    const grid = document.querySelector(".cards-grid");
    const counter = document.getElementById("catalog-counter");

    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = `
      <div class="catalog-empty">
        <p>No hay humo que coincida con tu búsqueda. Intenta otros filtros.</p>
        <button class="btn btn--secondary" data-js="clear-filters">Limpiar filtros</button>
      </div>
    `;
        if (counter) counter.textContent = "Mostrando 0 productos";
        return;
    }

    grid.innerHTML = products.map(createProductCard).join("");

    if (counter) {
        counter.textContent = `Mostrando ${products.length} de ${productsMock.length}`;
    }

    // Re-adjuntar manejadores de evento para botones nuevos
    attachCartListeners();
}

/**
 * Filtra los productos según el estado actual
 */
function filterProducts() {
    const { color, aroma, intensity, format, edition } = catalogState.filters;

    const filtered = productsMock.filter(product => {
        const matchColor = color === "all" || product.color === color;
        const matchAroma = aroma === "all" || product.aroma === aroma;
        const matchIntensity = intensity === "all" || product.intensity === intensity;
        const matchFormat = format === "all" || product.format === format;
        const matchEdition = edition === "all" || product.edition === edition;

        return matchColor && matchAroma && matchIntensity && matchFormat && matchEdition;
    });

    renderCatalog(filtered);
}

/**
 * Inicializa los listeners de los filtros
 */
function initFilters() {
    const filterInputs = document.querySelectorAll(".catalog-filters__select");

    filterInputs.forEach(select => {
        select.addEventListener("change", (e) => {
            const filterType = e.target.dataset.filterType;
            catalogState.filters[filterType] = e.target.value;
            filterProducts();
        });
    });

    // Listener para botón "Limpiar filtros" (delegación o directo si existe)
    document.addEventListener("click", (e) => {
        if (e.target.dataset.js === "clear-filters") {
            resetFilters();
        }
    });
}

function resetFilters() {
    catalogState.filters = {
        color: "all",
        aroma: "all",
        intensity: "all",
        format: "all",
        edition: "all"
    };

    // Restablecer apariencia visual de los selects
    document.querySelectorAll(".catalog-filters__select").forEach(select => {
        select.value = "all";
    });

    filterProducts();
}

/**
 * Conecta los botones de agregar al carrito (necesita que main.js exponga lógica o usar evento custom)
 * Por ahora, usaremos un evento custom que main.js pueda escuchar, o llamamos a una función global si existe.
 * Dado que main.js tiene lógica de carrito interna, lo ideal es que main.js escuche clicks en el documento
 * o que expongamos una función.
 * 
 * Para mantener desacople, dispararemos un CustomEvent 'add-to-cart-request'.
 */
function attachCartListeners() {
    const buttons = document.querySelectorAll("[data-js='add-to-cart']");
    buttons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const card = e.target.closest(".product-card");
            if (card) {
                // Disparar evento para que main.js lo capture
                const event = new CustomEvent("cart:add", {
                    detail: {
                        id: card.dataset.productId,
                        name: card.dataset.productName,
                        price: Number(card.dataset.productPrice)
                    },
                    bubbles: true
                });
                document.dispatchEvent(event);
            }
        });
    });
}

/**
 * Inicialización
 */
document.addEventListener("DOMContentLoaded", () => {
    console.log("[catalog] Inicializando catálogo...");
    renderCatalog(productsMock);
    initFilters();
});
