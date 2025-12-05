
## 1️⃣ Estructura de carpetas propuesta

Ya que leí hoy de microfrontend y he practicado Angular me viene muy bien con Sass ordenarme desde ya.


ecommerce-frontend/
├─ index.html               # punto de entrada 
├─ assets/
│  ├─ css/
│  │   └─ styles.css        # generado desde Sass 
│  ├─ js/
│  │   ├─ main.js           # "shell": inicia los módulos
│  │   ├─ hero.js           # módulo portada
│  │   ├─ catalog.js        # módulo catálogo / productos
│  │   ├─ voice-search.js   # módulo búsqueda por voz (más adelante)
│  │   └─ contact.js        # módulo contacto / formulario
│  └─ scss/
│      ├─ abstracts/        # variables, mixins (patrón 7–1)
│      ├─ base/             # reset, tipografía, base
│      ├─ layout/           # header, secciones, footer
│      ├─ components/       # botones, cards, input-group, etc.
│      ├─ pages/            # estilos específicos de páginas (home)
│      ├─ themes/           # temas (dark, etc.)
│      ├─ vendors/          # overrides de librerías externas
│      └─ main.scss         # archivo que importa todo y compila a styles.css
├─ docs/
│  └─ 01-brief.md           # documentación base.
└─ package.json             # si decido usar npm + sass

