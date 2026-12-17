# Space Tourism — Turismo espacial

[![Deploy](https://github.com/14BryanEspinoza/space-tourism/actions/workflows/deploy.yml/badge.svg)](https://github.com/14BryanEspinoza/space-tourism/actions/workflows/deploy.yml)
[![CI](https://github.com/14BryanEspinoza/space-tourism/actions/workflows/ci.yml/badge.svg)](https://github.com/14BryanEspinoza/space-tourism/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> Sitio de turismo espacial construido con **Astro 7** (SSG) y **Tailwind CSS v4**: cuatro rutas estáticas, fondos art-directed, fuentes auto-hospedadas y tabs accesibles con estado en la URL. Contenido en español, tema oscuro y despliegue automático en GitHub Pages.

![Preview](public/og-image.png)

---

## 🌐 Demo en vivo

**<https://14bryanespinoza.github.io/space-tourism/>**

---

## 🚀 Inicio rápido

```bash
pnpm install       # instalar dependencias
pnpm dev           # desarrollo local → http://localhost:4321/space-tourism/
pnpm preview       # previsualizar el build
```

**Verificación** — los cinco checks deben pasar en `0`:

```bash
pnpm format:check && pnpm lint && pnpm check && pnpm test && pnpm build
```

| Comando             | Resultado esperado                 |
| ------------------- | ---------------------------------- |
| `pnpm format:check` | 0 archivos sin formatear           |
| `pnpm lint`         | 0 errores                          |
| `pnpm check`        | `astro check`: 0 errores, 0 avisos |
| `pnpm test`         | 43 tests con Vitest                |
| `pnpm build`        | 5 páginas generadas                |

| Comando adicional | Uso                                                      |
| ----------------- | -------------------------------------------------------- |
| `pnpm lint:fix`   | `eslint . --fix`                                         |
| `pnpm format`     | `prettier --write .`                                     |
| `pnpm lighthouse` | Lighthouse CI sobre las cuatro rutas                     |
| `pnpm commitlint` | Validar un mensaje de commit contra Conventional Commits |

> **Node ≥ 22.22.3** (declarado en `engines` y en `.nvmrc`), **pnpm 11.21.0** (`packageManager`).

---

## 🎯 Alcance

Esto es una práctica de frontend, no un producto. Lo siguiente es **intencional**, no un pendiente:

| Punto                | Estado real                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Datos**            | `src/data/data.json` con 4 destinos, 4 tripulantes y 3 tecnologías, validado con **Zod** en build: un campo faltante o mal tipado rompe el build. |
| **Origen**           | Es una copia del dataset del reto de Frontend Mentor, no una integración en vivo.                                                                 |
| **Estado**           | Sin backend ni base de datos: la tab activa vive en `?item=<slug>` y el resto es HTML estático.                                                   |
| **Tema**             | Solo oscuro por decisión de diseño; no hay toggle ni `prefers-color-scheme` para el tema.                                                         |
| **Tests**            | Vitest sobre la lógica pura de `src/lib/` y sobre los controladores DOM (`happy-dom`). Sin E2E ni Playwright.                                     |
| **Fuera de alcance** | PWA, service worker, i18n con framework, estado global y API en build. Se evaluaron y se descartaron por no aportar al problema.                  |
| **Idioma**           | Contenido y metadata en español (`lang="es"`); código, configuración y commits en inglés.                                                         |

---

## 🗺️ Rutas

| Ruta           | Página        | Contenido                                                                      |
| -------------- | ------------- | ------------------------------------------------------------------------------ |
| `/`            | Home          | Hero, copy de bienvenida y CTA "Explorar"                                      |
| `/destination` | Destino       | 4 destinos con tabs, distancia y tiempo de viaje; estado en `?item=<slug>`     |
| `/crew`        | Tripulación   | 4 tripulantes con dots, cargo y biografía; estado en `?item=<slug>`            |
| `/technology`  | Tecnología    | 3 tecnologías con tabs numéricos, portrait/landscape; estado en `?item=<slug>` |
| `/404`         | No encontrada | Error en español con `noindex`, excluida del sitemap                           |

---

## ✨ Características

- **Astro 7 (SSG)** — 5 páginas estáticas, sin adapter y sin islas; el JS de cliente es un bundle de ~1.1 KB gzip más ~0.7 KB para las tabs.
- **Dataset validado en build** — `src/data/data.json` pasa por un schema de **Zod**; `src/lib/dataset.ts` indexa por slug y falla si hay duplicados.
- **Tabs accesibles y compartibles** — `role="tablist"`, `tab`, `tabpanel`, roving `tabindex`, flechas + Home/End y `?item=<slug>` con `replaceState`. El HTML de los cuatro paneles se renderiza en build; sin JS queda visible el primero.
- **Fondos art-directed** — un `<picture>` por ruta elige mobile / tablet / desktop desde `src/assets/backgrounds/`; sin lógica de fondo en JavaScript.
- **Imágenes optimizadas** — `astro:assets` + Sharp generan AVIF y WebP; las imágenes del primer ítem cargan con prioridad alta y el resto en lazy.
- **Fuentes auto-hospedadas** — Bellefair (display) y Barlow Condensed (UI) en 10 archivos woff2 (latin + latin-ext) con sus licencias OFL; cero peticiones a Google Fonts.
- **SEO por página** — `canonical`, Open Graph, Twitter Card, `robots.txt`, `@astrojs/sitemap` (4 URLs) e imagen social con dimensiones verificadas por test.
- **Calidad de código** — TypeScript strict (0 `any`), ESLint 10 + Prettier, Husky + lint-staged, **commitlint** y CI con budget de Lighthouse.

---

## ♿ Accesibilidad

- **Skip link real** — mueve el foco a `<main id="contenido" tabindex="-1">`.
- **Menú móvil** — botón con `aria-expanded` y `aria-controls`; al abrir, `<main>` y el skip link quedan `inert`, el foco entra al panel y Escape lo devuelve al botón. Se cierra con click afuera, al elegir un link y al pasar a desktop.
- **Tabs con semántica ARIA** — `tablist`/`tab`/`tabpanel`, `aria-selected`, `aria-controls`, `aria-labelledby`, roving `tabindex` y `aria-orientation` vertical en Technology desde 1024px.
- **Objetivos táctiles de 44 px** — logo, toggle del menú, dots de Crew y tabs numéricos.
- **Contraste medido sobre los tokens reales**: texto blanco sobre `#0b0d17` → **19.37:1** (AAA); `--space-blue` `#d0d6f9` → **13.53:1** (AAA); índices `0X` con `text-white/50` → **5.35:1** (AA).
- **Sin scroll horizontal a 320 px** en las cuatro rutas (verificado en Chromium) y `prefers-reduced-motion` desactiva transiciones y `scroll-behavior`.
- **Lighthouse** — accesibilidad **1.0** en `/`, `/destination/`, `/crew/` y `/technology/`.

---

## ⚡ Performance

| Optimización               | Implementación                                                                                                  |
| -------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Peso de primera visita** | Home ≈ 8.9 KB gzip (HTML 2.6 + CSS 5.2 + JS 1.1) más 37.6 KB de las dos fuentes precargadas                     |
| **JS mínimo**              | Nav 1.1 KB + tabs 0.7 KB gzip; la lógica de decisión vive en `src/lib/` y no llega al navegador                 |
| **LCP con prioridad**      | Fondo de la ruta y primera imagen con `fetchpriority="high"` / `loading="eager"`; el resto en lazy              |
| **Sin reflow**             | CLS **0** en las cuatro rutas; todas las imágenes declaran `width` y `height`                                   |
| **Budget en CI**           | Lighthouse falla si accesibilidad o SEO bajan de 1, best practices de 0.95, CLS de 0.05 o el JS de 16 KB        |
| **Medición local**         | Performance **100**, LCP 0.9–1.4 s y CLS 0 en las cuatro rutas (Chromium headless, sin compresión en el server) |

---

## 📁 Estructura del proyecto

```text
src/
├── assets/
│   ├── backgrounds/     # 12 JPG (mobile/tablet/desktop por ruta)
│   ├── crew/            # retratos PNG
│   ├── destination/     # imágenes PNG
│   ├── fonts/           # 10 woff2 + licencias OFL
│   ├── shared/          # logo e íconos
│   └── technology/      # portrait y landscape JPG
├── components/          # Header y PageHeading
├── data/                # data.json (4 destinos, 4 tripulantes, 3 tecnologías)
├── layouts/             # BaseLayout.astro (shell, metadata, fondos)
├── lib/                 # schema, dataset, images, backgrounds, nav, paths, tabs
├── metadata/            # site.ts y el test de la imagen social
├── pages/               # index, destination, crew, technology, 404
├── scripts/             # nav.ts, tabs.ts y sus tests DOM
└── styles/              # global.css (tokens, fuentes y componentes)
public/
├── favicon.png
├── og-image.png         # 1440×820: imagen social
└── robots.txt
scripts/
└── lighthouse.mjs       # documento raíz que audita Lighthouse CI
.github/workflows/
├── ci.yml               # validate + lighthouse
└── deploy.yml           # build + deploy a GitHub Pages
```

Aliases de `tsconfig.json`: `@assets`, `@components`, `@data`, `@layouts`, `@lib`, `@metadata`, `@scripts`, `@sections`, `@styles`.

---

## 📦 Datos y metadata

| Archivo                  | Contenido                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `src/data/data.json`     | 4 destinos, 4 tripulantes y 3 tecnologías con slug, nombre, descripción e imágenes                |
| `src/lib/schema.ts`      | Schema de Zod y tipos derivados                                                                   |
| `src/lib/dataset.ts`     | Dataset validado, índices por slug y lookups (`getDestination`, `getCrewMember`, `getTechnology`) |
| `src/lib/images.ts`      | Resolución de imágenes con `import.meta.glob` y error explícito si falta un archivo               |
| `src/lib/backgrounds.ts` | Mapa de ruta a fondo mobile/tablet/desktop                                                        |
| `src/lib/nav.ts`         | `NAV_ITEMS`, normalización de path con base y ruta activa                                         |
| `src/lib/tabs.ts`        | Parseo de `?item=`, fallback al primer ítem y construcción del search string                      |
| `src/metadata/site.ts`   | Nombre, locale, autor y la imagen social con sus dimensiones reales                               |

---

## 🔧 Stack

| Herramienta         | Versión  | Uso                                        |
| ------------------- | -------- | ------------------------------------------ |
| Astro               | 7.5.1    | SSG, optimización de assets                |
| Tailwind CSS        | 4.3.5    | Utility-first + design tokens vía `@theme` |
| TypeScript          | 5.7.3    | Tipado estricto (`astro check`)            |
| Zod                 | 4.6.7    | Validación del dataset en build            |
| Vitest              | 5.1.2    | Tests de lógica y controladores DOM        |
| happy-dom           | 21.0.4   | Entorno DOM para los tests de scripts      |
| ESLint              | 10.17.0  | Linting (plugin-astro, plugin-tailwindcss) |
| Prettier            | 3.10.3   | Formato (plugin-astro, plugin-tailwindcss) |
| @astrojs/check      | 0.9.12   | Diagnósticos de tipos Astro                |
| @astrojs/sitemap    | 3.7.8    | `sitemap-index.xml`                        |
| astro-icon          | 1.2.0    | Iconos SVG con tree-shaking (Lucide)       |
| Sharp               | 0.35.6   | Transformación de imágenes en build        |
| Husky / lint-staged | 9 / 17.7 | Git hooks                                  |
| commitlint          | 19.8.1   | Conventional Commits en cada commit        |
| Lighthouse CI       | 0.17.0   | Budget de accesibilidad, SEO y peso        |

---

## 🔁 CI/CD

**`ci.yml`** — en cada push a `main`/`develop` y en cada pull request:

1. `pnpm install --frozen-lockfile`
2. `pnpm check`
3. `pnpm lint`
4. `pnpm format:check`
5. `pnpm commitlint --from <base> --to <head>` (solo en pull requests: `git merge` no ejecuta el hook local)
6. `pnpm test`
7. `pnpm build`
8. `pnpm lighthouse` en un job aparte, que publica los reportes como artefacto

El hook de `pre-commit` rechaza commits directos a `main` y `develop`, y `commit-msg` valida el mensaje con commitlint.

**`deploy.yml`** — en push a `main` (o manual vía `workflow_dispatch`):

1. `withastro/action` → instala y buildea
2. `actions/deploy-pages` → publica `dist/` en el entorno `github-pages`

`site` y `base` viven en `astro.config.mjs`:

```js
site: "https://14bryanespinoza.github.io",
base: "/space-tourism/",
```

---

## 📝 Licencia

[MIT](LICENSE) — libre para uso personal y educativo.
