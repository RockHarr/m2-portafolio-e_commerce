# Brief – Proyecto E-commerce Frontend (Módulo 2)

Este documento resume la base del proyecto de **e-commerce** que desarrollaré
en el curso de Frontend. La idea es tratarlo como un proyecto profesional:
pensar primero en **arquitectura, UX y UI**, y luego implementar en código.

---

## 1. Contexto

El objetivo del proyecto es construir la interfaz de un **e-commerce sencillo**,
pero bien diseñado, que sirva como:

- ejercicio de clase,
- pieza de portafolio en GitHub,
- espacio para aplicar buenas prácticas modernas de frontend.

El profesor ha insistido en:

- usar HTML semántico,
- cuidar la responsividad (Mobile First),
- trabajar con CSS/Sass bien estructurado (BEM, patrón 7–1),
- integrar JavaScript para interacciones reales,
- versionar todo en Git y publicarlo en GitHub.

---

## 2. Objetivo general

Diseñar y desarrollar una **landing tipo e-commerce** que muestre:

- un catálogo de productos (o servicios),
- una portada clara (hero),
- secciones de valor (beneficios, destacados),
- un formulario de contacto / suscripción,
- y al menos una funcionalidad “extra” (ej. búsqueda por voz, filtro de productos).

Todo debe ser entendible tanto para:

- el profesor (que revisa código),
- como para alguien no técnico que entra a la página.

---

## 3. Público objetivo

- **Docente y equipo del curso**  
  Revisan la calidad del código, estructura, uso de buenas prácticas
  (semántica, BEM, Sass, JS, Git, etc.).

- **Reclutadores / desarrolladores junior** (futuro cercano)  
  Buscan ejemplos de interfaces claras, orden en el código, capacidad de
  trabajar con componentes y separar responsabilidades (microfrontend mental).

- **Usuario final no técnico**  
  Solo quiere:
  - entender qué vende la tienda,
  - ver productos fácilmente,
  - confiar en la interfaz,
  - y poder contactar o comprar sin perderse.

---

## 4. Páginas y secciones

El proyecto será **una sola página (one-page app)** con scroll vertical:

1. **Header + Navegación**
   - logo + nombre de la tienda,
   - links: Inicio, Catálogo, Cómo funciona, Contacto.

2. **Hero (portada)**
   - título principal,
   - subtítulo corto explicando la propuesta de valor,
   - 1–2 botones de acción:
     - “Ver productos” (scroll a catálogo),
     - “Ver cómo funciona”.

3. **Catálogo / Productos destacados**
   - tarjetas (cards) con:
     - nombre del producto,
     - breve descripción,
     - precio / etiqueta,
   - posibilidad de agregar:
     - filtros simples (ej. categoría,
       “más vendidos”, etc.).

4. **Sección “Cómo funciona / Beneficios”**
   - pasos simples (1–2–3),
   - o lista de beneficios de la tienda (envíos, seguridad, etc.).

5. **Sección “Contacto / Suscripción”**
   - formulario con:
     - nombre,
     - correo,
     - mensaje o intención (ej. “cotizar”, “duda”, etc.),
   - aplicará el componente `input-group` con estados normal y error.

6. **Footer**
   - derechos reservados,
   - año actual dinámico (JS),
   - enlace al repositorio en GitHub.

---

## 5. Arquitectura frontend (visión microfrontend ligera)

Aunque el proyecto se despliegue como un solo `index.html`, se organizará
como si hubiera varios “micro-módulos”:

- **Shell / layout**
  - `index.html` + `assets/js/main.js`
  - `assets/scss/base/`, `assets/scss/layout/`
  - Se encarga del header, main, footer y estructura general.

- **Módulo Hero**
  - Marcas de datos con `data-js="hero"` y un botón que hace scroll al catálogo.
  - JS en `assets/js/hero.js`.

- **Módulo Catálogo**
  - Cards de productos con clases BEM (`card`, `card__title`, etc.).
  - JS en `assets/js/catalog.js` (eventos de filtro o selección).

- **Módulo Búsqueda por voz** (opcional / avanzado)
  - Botón de mic con `data-js="voice-btn"`.
  - JS en `assets/js/voice-search.js` usando Web Speech API (cuando se implemente).

- **Módulo Contacto**
  - Formulario con grupos `input-group`.
  - Validación básica en `assets/js/contact.js`.

`assets/js/main.js` actúa como “orquestador”: inicializa cada módulo solo si
existen sus nodos correspondientes en el DOM.

---

## 6. Arquitectura de estilos (Sass 7–1)

Se usará el patrón Sass **7–1**:

```
assets/scss/
├── abstracts/   # variables, mixins
├── base/        # reset, tipografía, estilos globales
├── layout/      # header, secciones, footer
├── components/  # botones, cards, input-group, badges, etc.
├── pages/       # estilos específicos de la página home
├── themes/      # futuros temas (dark, alto contraste)
├── vendors/     # ajustes sobre librerías externas (ej. Bootstrap)
└── main.scss    # importa todo lo anterior y compila a assets/css/styles.css
```

El navegador solo cargará el CSS compilado:

```html
<link rel="stylesheet" href="assets/css/styles.css">
```

Se podrá compilar de dos formas:

- **Live Sass Compiler** (lo que sugiere el profesor), o
- **npm run sass / npm run sass:watch** si se trabaja con Node y Sass CLI.

## 7. Tecnologías y prácticas a aplicar

### HTML5 semántico

- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`

### CSS3 / Sass

- Enfoque Mobile First
- Flexbox y Grid para layout
- BEM para nombres de clases
- Patrón 7–1 para organizar Sass

### JavaScript

- `"use strict"`
- `let` / `const`
- DOM + eventos (click, change, submit)
- Mensajes en consola (console.log, etc.)
- Funciones por módulo (microfrontend mental)

### Git / GitHub

- Repositorio dedicado
- Commits pequeños y descriptivos
- README bien escrito

## 8. Estado inicial

- [x] Definición de base (este brief)
- [ ] Crear carpeta de arranque (index.html, assets/css/styles.css, assets/js/main.js)
- [ ] Configurar Sass (carpetas + main.scss)
- [ ] Implementar estructura HTML de la landing
- [ ] Estilos base responsivos
- [ ] Interacciones JS mínimas
- [ ] Extras (búsqueda por voz, filtros, etc.)