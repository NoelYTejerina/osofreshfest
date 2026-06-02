# 🍺 OsoFreshFest 2026 — Web App del Festival de Cerveza Artesana

Aplicación web interactiva (SPA) para explorar, filtrar y valorar las cervezas participantes en el festival OsoFreshFest 2026. Diseñada con enfoque **Mobile-First** para uso en el propio evento, con arquitectura modular, testing automatizado y despliegue profesional en **Cloudflare Pages**.

> 📱 **Nota de visualización:** Esta aplicación fue diseñada con enfoque estricto **Mobile-First** para ser utilizada por los asistentes durante el festival. Si la visualizas desde un ordenador de escritorio, pulsa `F12`, abre las DevTools y activa la **vista de dispositivo móvil** (Device Toolbar) para disfrutar de la experiencia de usuario (UX) óptima.

---

### 🔸 Landing pública  
https://osofreshfest.nytsv.es

### 🔸 Aplicación Web (V2 — Arquitectura Modular)  
https://osofreshfest2026.apps.nytsv.es

### 🔸 Aplicación Web (V1 — MVP Original)  
https://v1-osofreshfest2026.apps.nytsv.es

---

## 🟧 Resumen Ejecutivo

OsoFreshFest 2026 es una aplicación web interactiva diseñada para gestionar, explorar y valorar las cervezas participantes en un festival real de cerveza artesana (9 de mayo de 2026, Pabellón de Chamartín, Madrid).

El proyecto demuestra dominio de desarrollo frontend profesional, gestión de datos, optimización móvil, persistencia local, arquitectura modular, testing automatizado y despliegue en producción.

La aplicación gestiona:
- Más de **50 cervezas** de **15 fábricas** internacionales
- **Buscador avanzado** por nombre de fábrica y estilo de cerveza
- **Índice alfabético** con carrusel infinito bidireccional
- **Sistema de valoración** interactivo con estrellas (1-5) y badge especial para 5★
- **Check-in** de cervezas probadas con contadores automáticos
- **Comparativa visual** con ratings de Untappd (enlace directo)
- **Soporte bilingüe** (Español / Inglés) sin recarga de página
- **Modo Día/Noche** con persistencia completa
- Funcionamiento **100% offline** gracias a persistencia en `localStorage`

---

## 🛠️ Stack Tecnológico

![HTML](https://img.shields.io/badge/HTML-5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-Dynamic-000000?logo=json&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?logo=cloudflare&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-Unit_Tests-6E9F18?logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E_Tests-2EAD33?logo=playwright&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI/CD-2088FF?logo=githubactions&logoColor=white)
![Mobile First](https://img.shields.io/badge/Design-Mobile--First-00C853)

---

## 🏗️ Arquitectura Modular (V2)

Esta versión representa una **refactorización completa** del MVP original (V1), migrando de una estructura monolítica a una arquitectura de servicios desacoplados siguiendo el principio de **Responsabilidad Única (SRP)**:

```
src/
├── index.html              # Punto de entrada HTML5 semántico
├── cervezas.json            # Base de datos (JSON dinámico)
├── styles/
│   └── styles.css           # Diseño responsivo completo (Mobile-First)
├── js/
│   ├── app.js               # Controlador principal (orquestador DOM + eventos)
│   ├── api.js               # Servicio de datos (fetch + manejo de errores)
│   ├── storage.js           # Servicio de persistencia (localStorage encapsulado)
│   ├── i18n.js              # Servicio de internacionalización (ES/EN)
│   ├── beerUtils.js         # Funciones puras (filtros, ordenación, rating)
│   └── constants.js         # Diccionario de IDs y claves (elimina Magic Strings)
├── imagenes/                # Assets optimizados (.webp)
└── logos/                   # Logos de fábricas optimizados (.webp)
```

### Mejoras respecto a la V1 (MVP)

| Aspecto | V1 (MVP) | V2 (Modular) |
|---|---|---|
| **Arquitectura** | Monolito (`app.js` — 533 líneas) | 6 módulos ES6 desacoplados (SRP) |
| **Testing** | Sin tests | Vitest (100% cobertura) + Playwright E2E |
| **CI/CD** | Deploy manual | GitHub Actions automatizado |
| **Internacionalización** | Solo español | Bilingüe (ES/EN) con servicio i18n |
| **Modo Oscuro** | No disponible | Completo con persistencia |
| **Carrusel** | Scroll lineal | Scroll infinito bidireccional |
| **Imágenes** | PNG (pesadas) | WebP optimizado (hasta 70% más ligero) |
| **Código** | Magic Strings en DOM | Constantes centralizadas |
| **Persistencia** | Básica | StorageService con manejo de errores |
| **UX** | Funcional | Glassmorphism, Sticky Blur, Toasts, Badges |

---

## 🚀 Características Principales

### 🔎 Búsqueda Avanzada
- Filtro por nombre de fábrica (case-insensitive)
- Filtro por estilo de cerveza (IPA, Stout, Sour, etc.)
- Navegación alfabética con carrusel infinito y flechas de control
- Ocultación automática de fábricas sin coincidencias
- Estado vacío informativo cuando no hay resultados

### ⭐ Valoración de Cervezas
- Sistema de 5 estrellas editable con feedback visual (hover)
- Toggle inteligente: clic en la misma estrella → reset a 0
- Badge especial animado para valoraciones de 5 estrellas
- Comparativa visual con rating de Untappd (solo lectura)
- Enlace directo a la ficha de Untappd de cada cerveza

### 🍺 Gestión de Check-in
- Checkbox por cerveza con feedback visual y toast
- Contadores globales: totales y probadas
- Persistencia completa en `localStorage`

### 🌙 Modo Día/Noche
- Conmutador visual con iconos SVG
- Paleta de colores adaptada a la identidad de marca
- Persistencia automática entre sesiones

### 🌐 Soporte Bilingüe (ES/EN)
- Conmutador de idioma sin recarga de página
- Traducciones completas: labels, placeholders, mensajes y toasts
- Persistencia del idioma seleccionado

### 📱 Diseño Mobile-First
- Header sticky con efecto glassmorphism (blur)
- Controles táctiles optimizados
- Imágenes optimizadas en formato `.webp` con fallback
- Botón flotante de "Scroll to Top" contextual

---

## 🚀 Despliegue Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/NoelYTejerina/v2-osofreshfest2026.git

# 2. Instalar dependencias
npm install

# 3. Servir la aplicación (requiere servidor HTTP por ES Modules)
# Opción A: Con Live Server de VSCode → abrir src/index.html
# Opción B: Con npx
npx serve src
```

> **Nota**: Al usar ES Modules (`type="module"`), abrir el HTML directamente con doble clic provocará errores de CORS. Siempre debe servirse a través de `http://localhost`.

---

## 🧪 Testing

Este proyecto implementa una estrategia de testing completa en dos niveles:

### Pruebas Unitarias — Vitest (100% Cobertura)

Verifican las funciones puras de negocio (`beerUtils.js`): parseo de estilos, filtrado, ordenación, estadísticas y cálculo de rating.

```bash
# Ejecutar tests unitarios
npm run test

# Ejecutar con informe de cobertura
npm run test:coverage
```

| Métrica | Cobertura |
|---|---|
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |

### Pruebas End-to-End — Playwright

Simulan el comportamiento completo del usuario: carga, búsqueda, filtrado, rating, check-in, cambio de tema/idioma, persistencia en `localStorage` y más.

```bash
# Instalar navegadores de Playwright
npx playwright install

# Ejecutar tests E2E
npx playwright test

# Ver informe visual
npx playwright show-report
```

### CI/CD — GitHub Actions

Cada `push` o `pull_request` a `main` ejecuta automáticamente:
1. ✅ Tests unitarios (Vitest)
2. ✅ Tests E2E (Playwright en Chromium, Firefox y WebKit)
3. 📊 Artifacts: informe de Playwright disponible para descarga

---

## 🌐 Infraestructura y Despliegue

### DNS y Subdominios
| Subdominio | Destino |
|---|---|
| `osofreshfest.nytsv.es` | Landing pública (info del festival) |
| `osofreshfest2026.apps.nytsv.es` | App V2 (esta versión) |
| `v1-osofreshfest2026.apps.nytsv.es` | App V1 (MVP Legacy) |

### Optimización de Rendimiento (Cloudflare)
- **Cache Everything** para HTML, CSS, JS, JSON e imágenes
- **Edge TTL** para maximizar hit rate en CDN global
- **Compresión Brotli** automática
- **Imágenes WebP** optimizadas (hasta 70% más ligeras que PNG)
- Rendimiento objetivo: **80–95% de cache hit rate**

### CI/CD
- Cada `git push` a `main` → despliegue automático en Cloudflare Pages
- Pipeline de tests automatizados en GitHub Actions
- CDN global con latencia mínima

---

## 🧠 Decisiones Técnicas

- **Vanilla JavaScript (ES6+)** para demostrar dominio del lenguaje base sin dependencia de frameworks
- **Arquitectura modular** con ES Modules para escalabilidad y mantenibilidad
- **CSS puro** con Flexbox, Grid y Custom Properties (variables CSS)
- **JSON externo** para separar datos y lógica de presentación
- **localStorage** para persistencia sin backend ni bases de datos
- **WebP** para optimización de assets y tiempos de carga
- **Cloudflare Pages** por simplicidad, velocidad, SSL automático y CI/CD integrado
- **Vitest + Playwright** como stack de testing profesional
- **GitHub Actions** para integración continua automatizada

---

## 🎨 Consideraciones de Diseño UI/UX

- **Accesibilidad**: Botones grandes, contrastes adecuados, SVGs interactivos y HTML5 semántico
- **Persistencia total**: Ratings, check-ins, tema e idioma sobreviven al cierre del navegador
- **Feedback inmediato**: Sistema de Toasts para cada acción del usuario
- **Limpieza segura**: Botón de "Limpiar Datos" con confirmación antes de borrar
- **Scroll inteligente**: Botón flotante contextual y carrusel infinito sin frustración
- **Glassmorphism**: Sombras sutiles y barras pegajosas con efecto desenfocado (blur)

---

## 🤝 Autor

**Noel Yazdani**  
GitHub: [NoelYTejerina](https://github.com/NoelYTejerina)  
LinkedIn: [noel-yazdani-tejerina](https://www.linkedin.com/in/noel-yazdani-tejerina-9b865a3b5)

> ⚠️ **Disclaimer:** Este es un proyecto independiente desarrollado con fines de portfolio profesional. No está afiliado, patrocinado ni respaldado oficialmente por Oso Brew Co ni por la organización del OsoFreshFest. Todas las marcas, logos e imágenes pertenecen a sus respectivos propietarios.

---

*Desarrollado con pasión para el Oso Fresh Festival 2026. ¡Salud! 🍻*
