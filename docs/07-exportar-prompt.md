# Exportar prompt

Todo Floe Ecosystem en un solo archivo, el **DESIGN.md**, para dárselo a Claude, Figma Make, Lovable o cualquier IA antes de pedirle un artifact, una pantalla o un texto. Es el resumen del sistema: tokens con sus valores, componentes y cuándo usar cada uno, íconos, layout, escritura y reglas.

## Cómo usarlo

1. Copiá el bloque de abajo completo.
2. En Claude, pegalo al principio de la conversación o en las instrucciones del proyecto. En Figma Make o Lovable, adjuntalo como `DESIGN.md`.
3. Pedí lo que necesitás; la IA ya conoce las decisiones del sistema.
4. Si algo no existe en el sistema, la IA tiene que frenar y preguntarte antes de crearlo.

## Dónde vive y cómo se mantiene

- **El original** es el repo público `github.com/FlorenciaAcu/floe-ecosystem`: es la fuente de verdad, con todo el sistema (DESIGN.md, tokens, componentes y pestañas) para usarlo con cualquier IA. Link directo: `https://raw.githubusercontent.com/FlorenciaAcu/floe-ecosystem/main/DESIGN.md`
- **Acá**, en esta pestaña, está la misma copia para leerla y copiarla desde el kit.
- **Copia** en la raíz del repo del portfolio, para que la lea Claude Code.
- Si cambia el sistema, se actualiza primero el repo y después esta pestaña y la copia del portfolio, en la misma pasada. Si algo no coincide, gana el repo.

## DESIGN.md

````markdown
# DESIGN.md · Floe Ecosystem

Sistema de diseño profesional de Florencia Acuña. Este archivo le dice a un agente de IA cómo tiene que verse y sentirse todo lo que produzca para la familia Floe Ecosystem: webs, propuestas, planes de trabajo, benchmarkings, relevamientos, herramientas y artifacts.

- **Fuente de verdad:** el repo público `github.com/FlorenciaAcu/floe-ecosystem` (este archivo, tokens, componentes y documentación). El kit navegable, con las mismas piezas, está en https://claude.ai/artifact/3Khgq7YsT3cGwtozahV8K9: si podés leerlo, leelo. Si no coinciden, gana el repo.
- **Tokens:** `tokens.json` y `tokens.css` del repo. florenciaux.com y florenciaacuna.com los implementan en su propio código.
- **Dónde vive:** en la raíz del repo y, como copia, en la pestaña "Exportar prompt" del kit. Se edita primero en el repo y después se copia, en la misma pasada.
- **Productos de la familia:** florenciaux.com (portfolio), florenciaacuna.com (consultora), la propuesta comercial, las herramientas de uso propio y Floe (la asistente virtual). Cada producto tiene su personalidad; el sistema es uno.
- **No es para piezas personales:** esas usan otro sistema. Regla: si lo ve otra persona, representa a Florencia en público o es una herramienta de trabajo, va acá. Si no está claro, preguntá antes de empezar.

---

## 0. Reglas para agentes (leer primero)

1. **Sin fallback.** Si el componente, el token o el ícono que necesitás no existe en este sistema, no lo inventes ni lo dibujes a mano. Frená y preguntá. Solo si te confirman que avances, crealo con estos tokens y esta gramática, y avisá en la respuesta que es nuevo.
2. **Primero lo que existe.** Antes de crear algo: buscalo en el sistema, usalo tal cual y sacá toda decisión de los tokens de abajo.
3. **Un valor, un token.** Nada de hex, tamaños o sombras sueltos fuera de `:root`. Usá los nombres de token como variables CSS (`var(--accent)`).
4. **Si es sistema, va en todos los productos; si es personalidad, cada producto decide.** Un elemento que aparece en dos productos pasa a ser sistema.
5. **Una sola estructura.** Si falta un dato, se oculta el campo. Nunca armes una estructura alternativa.
6. **Contexto bajo demanda.** Para un componente puntual, leé solo su ficha en el artifact (`components/<Nombre>/README.md`), no todo el sistema.

---

## 1. Atmósfera visual

**Premium tech, el escritorio ordenado de una diseñadora.** Negro profundo con magenta neón y cian puntual. Marco de selección de Figma, sticky notes de FigJam, hoja de cuaderno rayado, pestañas de colores y stickers. Cada elemento cumple una función: si solo adorna, no va.

- **Lindo, sin humo.** Claro, directo y con fundamento. Se tiene que notar el criterio de sistemas detrás.
- **Pensar en sistemas, no solo en pantallas.**
- **Honestidad antes que venta.** Sin métricas inventadas, sin precios en las webs, sin prometer lo que no se hace.
- **Humor con medida.** Gatos, tecito, natación, pilates y pizza viven en los stickers, nunca en los casos.
- **Densidad:** aireada. Una sección del home ocupa una pantalla, con el contenido centrado.
- **Lejos de:** violetas suaves, minimalismo genérico, degradados azul-violeta de IA, cards con emoji.

---

## 2. Paleta y roles

Dos temas: **sección clara** y **sección oscura** (Hero, CTA de cierre, Footer y DetailHero). Toda sección oscura lleva `data-header-theme="dark"`.

### Superficies y texto

| Token | Claro | Oscuro | Rol |
|---|---|---|---|
| `surface` | `#fafafa` | `#0a0a0a` | Fondo de sección |
| `surface-subtle` | `#f0f0f0` | `#171717` | Bloques internos, superficies apagadas |
| `surface-elevated` | `#ffffff` | `#141414` | Diálogos, hoja de cuaderno |
| `surface-raised` | `#ffffff` | `#1a1a1a` | Cards, paneles, inputs y menús de artifacts |
| `surface-sunken` | `#f0f0f0` | `#141414` | Track de tabs, filas alternas, track de progress |
| `ink` | `#111827` | `#ffffff` | Texto principal y títulos |
| `ink-secondary` | `#374151` | `#d1d5db` | Lectura secundaria |
| `ink-muted` | `#4b5563` | `#9ca3af` | Metadata y texto chico. Es el gris mínimo para texto sobre claro |
| `line` | `#e5e7eb` | `#262626` | Hairlines y divisores |
| `line-strong` | `#8a8f98` | `#6b7280` | Bordes de controles (3:1) |
| `line-decor` | `#d1d5db` | `#404040` | Solo decorativo (1.4:1), nunca como único indicador |
| `paper` | `#ffffff` | `#ffffff` | Hoja de cuaderno, blanca en los dos temas |

### Acento y marca

| Token | Claro | Oscuro | Rol |
|---|---|---|---|
| `accent` | `#cc0058` | `#ff006e` | Magenta como texto y foco: eyebrows, links, numeración, anillo de foco |
| `accent-fill` | `#cc0058` | `#cc0058` | Relleno del botón primary y del OpenCue en hover |
| `accent-hover` | `#a80048` | `#a80048` | Hover del primary |
| `accent-soft` | `#fdeaf2` | `#2a0a18` | Fondo tintado: chip accent, callout de nota |
| `on-accent` | `#ffffff` | `#ffffff` | Texto e íconos sobre `accent-fill` |
| `brand-magenta` | `#ff006e` | `#ff006e` | Magenta neón decorativo: blobs, marco del hero, margen del cuaderno |
| `brand-cyan` | `#00b8d4` | `#00e5ff` | Detalle puntual: manijas del marco, punto de los conectores, degradado |

### Estados (siempre con palabra, nunca solo color)

| Token | Claro | Oscuro | Fondo `-soft` claro / oscuro |
|---|---|---|---|
| `success` | `#047857` | `#34d399` | `#e3f4ec` / `#0f2a20` |
| `warning` | `#a15c07` | `#fbbf24` | `#fdf1dc` / `#2a2008` |
| `danger` | `#b91c1c` | `#f87171` | `#fde4e4` / `#2c1010` |

### Personalidad (mismo valor en los dos temas)

- Sticky notes, siempre en este orden: `note-yellow` `#fff3a6`, `note-pink` `#ffd6e3`, `note-cyan` `#d3f3fa`. Texto encima en `note-ink` `#374151`.
- Pestañas del índice, en orden: `flag-1` `#c8f0e0`, `flag-2` `#bfe0f2`, `flag-3` `#b4cdd3`, `flag-4` `#f2d3e6`, `flag-5` `#f3a5c0`.
- Cuaderno: `notebook-margin` `rgba(255,0,110,0.3)`, `notebook-rule` `rgba(0,150,200,0.2)` cada 1.65rem.
- Vidrio: `glass` `rgba(255,255,255,0.55)` / `rgba(255,255,255,0.1)`, borde `glass-border`, blur 16px.

### Reglas de color

- `#ff006e` nunca va como texto sobre claro. El cian nunca es texto sobre claro (2.2:1).
- El magenta es siempre el color de las acciones, en todos los productos. El cian es el acento de personalidad de florenciaacuna.com.
- Texto 4.5:1 en los dos temas. `accent` da 5.4:1 sobre claro y 5.2:1 sobre negro.

---

## 3. Tipografía

Solo dos familias.

- **Space Grotesk** (`display`): títulos, números y detalles "de código". **Un solo peso, 500**, con letras juntas. La jerarquía la da el tamaño, no el peso.
- **Manrope** (`sans`): todo lo demás, un peso más liviano que lo habitual. Lectura 300, chico 400, énfasis 500.

| Estilo | Familia | Tamaño (mobile → desktop) | Interlineado | Peso | Uso |
|---|---|---|---|---|---|
| `hero-title` | Space Grotesk | 30 → 42 (sm) → 52 (lg) → 60px (xl) | 1.15 | 500 | El único título grande: el titular del hero. −0.04em |
| `type-display` | Space Grotesk | 42 → 68 (md) → 84px (lg) | 1 | 500 | Título protagonista de una página. −0.04em |
| `type-h1` | Space Grotesk | 26 → 34 (md) → 38px (lg) | 1.1 | 500 | Título de sección. −0.035em |
| `type-h2` | Space Grotesk | 22 → 28 (md) → 30px (lg) | 1.15 | 500 | Bloque dentro de una sección. −0.03em |
| `type-h3` | Space Grotesk | 20 → 22 (md) → 24px (lg) | 1.25 | 500 | Subbloques, preguntas de Decisiones. −0.025em |
| `card-title` | Space Grotesk | 18px | 24px | 500 | Título de tarjeta |
| `type-title-compact` | Space Grotesk | 16px | 1.65 | 500 | Ítem de lista densa |
| `number` | Space Grotesk | 40px | 1 | 300 | Número decorativo de dos dígitos, cifras tabulares, `aria-hidden` |
| `type-s1` | Manrope | 17 → 18px (md) | 1.6 | 300 | Intro de sección, en `ink-muted` |
| `reading` | Manrope | 17px | 28px | 300 | Lectura larga en Prose, medida máxima 65 caracteres |
| `type-body` | Manrope | 16px | 1.65 | 300 | Texto narrativo |
| `ui` | Manrope | 15px | 24px | 400 | Texto de interfaz en artifacts |
| `card-text` | Manrope | 14.5px | 24px | 400 | Descripción de tarjeta, completa, sin puntos suspensivos |
| `type-caption` | Manrope | 14px | 1.55 | 400 | Fechas, estados, metadata |
| `button` | Manrope | 14px | 20px | 500 | Texto de botón, siempre en infinitivo |
| `label` | Manrope | 13px | 20px | 500 | Labels, tabs, chips de filtro |
| `type-eyebrow` | Manrope | 12px | 1.4 | 500 | MAYÚSCULAS en `accent`. Categoría que el título no contiene; nunca lo repite |

- Un solo título protagonista por vista.
- Títulos de sección con el patrón "Cómo/Qué + verbo", sin signos: "Cómo trabajé", "Qué aprendí".
- Sentence case en todo.
- En artifacts, interlineados en múltiplos de 4.

---

## 4. Componentes

Cada componente tiene su ficha en `components/<Nombre>/README.md`.

### Inventario cerrado

- **Layout y navegación:** `Hero`, `SectionHeader`, `Card` (default, soft, inverse), `Tabs` (2 a 5 vistas), `SideNav` (incluye `flags`), `Pager`, `SkipLink`, `IconButton`, `Toast`, `Dialog` (solo para confirmar algo destructivo), `AppShell`.
- **Contenido:** `Prose`, `Quote`, `Callout`, `Steps` (list, row, grid, notes), `Timeline`, `Matrix`, `Table`, `Glossary`, `MetaList`, `Stat`, `BarList`, `Progress`, `Badge` (estados y etiquetas), `EmptyState`, `Accordion`.
- **Aplicar y escribir:** `Apply`, `ActionPlan`, `Shift`, `Scale`, `Reflection`, `Checklist`, `Field`, `Select`, `Toggle`, `FilterChips` (filtros).
- **Utilidades:** `DownloadPdf` (en todo artifact), `OpenCue`, `SelectionFrame`, `Motion`.
- **Propios del portfolio y la familia:** `CaseList`, `CaseCard`, `CaseOutline`, `ProcessSteps`, `Decisions`, `Canvas`, `NotebookSheet`, `Sticker`, `GlassPanel`, `SystemMap`, `EcosystemMap`, `ContactCards`, `CrossBanner`, `ProposalSheet`, `ToolScene`, `Splash`.
- **Plantillas:** propuesta comercial, plan de trabajo, benchmarking, caso de estudio, ficha de caso, atlas o catálogo, mesa de seguimiento y panel de herramienta (pestaña Plantillas del artifact). Una pieza nueva arranca de su plantilla.

Si lo que necesitás no está en esta lista, aplicá la regla 0.1: frená y preguntá.

### Estilos clave

- **Botones:** solo cinco variantes, `primary`, `secondary`, `ghost`, `danger` e `inverse`. Forma `radius-pill`. Primary con `accent-fill` y texto `on-accent`; en hover pasa a `accent-hover` con `shadow-primary-hover`; al tocar, scale 0.96. Secondary de vidrio con borde `line-strong`. Texto en infinitivo con el verbo exacto ("Descargar PDF", no "Descarga").
- **Nunca botones deshabilitados.** Si falta completar algo, el botón queda activo y cada campo muestra su error con la solución. Si una acción está en curso, cambia el texto ("Preparando el PDF…") e ignora los clics de más. Si está fuera de rango, el botón no se muestra.
- **Cards:** fondo `surface-raised`, `shadow-card` en reposo y `shadow-raised` en hover si abren algo. Radio: `radius-lg` (16px) en la `Card` de los artifacts y `radius-card` (24px) en las cards y paneles de las webs. Una idea por card. Si la card entera abre algo, lleva `OpenCue` arriba a la derecha, el borde pasa a `accent` en hover y no tiene botones adentro. El marco de selección de Figma no va en las cards.
- **Marco de selección de Figma** (`SelectionFrame`, esquinas con manijas): solo en la cabecera de los detalles y en el diagrama "Cómo se conecta". No se reparte por otras piezas.
- **Chips y etiquetas:** se usan, de todos los tipos. Hay dos familias y no se mezclan:
  - **Etiqueta (`Badge`)**: dice qué es o en qué estado está algo. Texto de una o dos palabras, `radius-sm`, fondo suave, sin borde, sin hover ni cursor de mano. El tono significa algo: neutral = categoría o metadata, accent = nuevo o en foco, success, warning, danger = estados; en los casos de la consultora, servicio (magenta suave) e industria (cian suave). La categoría puede ir como etiqueta o como eyebrow.
  - **Chip de filtro (`FilterChips`)**: se toca para filtrar. `radius-pill`, borde `line-strong`, hover y `aria-pressed`; el elegido con fondo `accent-soft`, texto y borde `accent`. Para cambiar de vista se usan `Tabs`, no chips.
  - Lo que se ve como chip de filtro siempre filtra: una etiqueta nunca lleva forma de píldora con borde, para no parecer un botón que no responde.
  - Siempre con texto: el color nunca es la única señal.
- **Inputs:** `radius-md` (8px), borde `line-strong`, ayuda visible con `hint`, error con texto. No hay tooltips.
- **Línea punteada fina** (1px, gris): informativo o esbozo, nunca un botón.

### Qué componente usar según el contenido

| Si el contenido es… | Componente |
|---|---|
| Una idea central | `Quote` o `Callout` (accent) |
| Texto para leer de corrido | `Prose` |
| Pasos en orden, sin fecha | `Steps` list |
| Un modelo A → B → C | `Steps` row |
| Un método con siglas | `Steps` grid |
| Algo en el tiempo | `Timeline` |
| Dos ejes | `Matrix` |
| Opciones con los mismos criterios | `Table` |
| Un cambio de mirada | `Shift` |
| Cantidades | `BarList` · una cifra: `Stat` · un avance: `Progress` |
| Conceptos | `Glossary` · datos rápidos: `MetaList` |
| Contenido largo por partes | `Accordion` o `SideNav` flags + `Pager` links |
| Un sistema donde una cosa lleva a la otra | `Canvas` + `Steps` notes |
| Fichas para filtrar | `Card` con `Badge` + `FilterChips` |
| Hábitos o pasos para tildar | `Checklist` |

Un componente complejo por bloque. Si dos sirven, gana el más simple. Nada de diagramas decorativos.

### Íconos (catálogo)

Lucide 0.383.0, línea de 1.5px, sin rellenos. Tamaños 16, 20 o 24px (nunca más grandes). Color por defecto `ink-muted`; `ink` si el ícono es la única etiqueta; `accent` para activo.

Catálogo base: `arrow-up-right` (se abre), `menu` / `x`, `chevron-left` / `chevron-right`, `download`, `file-text`, `copy`, `search`, `sun` / `moon`, `star`, `trash-2` (solo dentro de un Dialog), `calendar`, `house` / `briefcase`, `message-circle`, `layers`, `users`. Estados: `circle-check` (success), `circle-alert` (warning), `circle-x` (danger), `info` (accent), `loader-circle` (ink-muted).

Si hace falta un ícono fuera de este catálogo, avisá cuál elegiste de Lucide y por qué. Nunca emojis, ni flechas o símbolos escritos como texto (↗ → ✓) en la interfaz: siempre el ícono SVG. Nunca otra librería mezclada.

---

## 5. Layout y espacio

- **Grilla de 8**, con pasos de 4 para detalles finos: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 20 · `space-6` 24 · `space-8` 32 · `space-10` 40 · `space-12` 48 · `space-14` 56 · `space-16` 64 · `space-20` 80px.
- Nada de `clamp()` ni `vh` en espaciados: pasos fijos por breakpoint.
- **Contenedores:** `content-wide` 80rem + `space-6` a los costados (el único eje horizontal) · `content-reading` 48rem · `content-narrow` 42rem.
- **Una sección = una pantalla** en el home: `calc(100svh - header-h)`, contenido centrado, `space-14` de padding mínimo. Si no entra, la sección crece; nunca se recorta.
- **Ritmo:** título → intro `space-5` · intro → contenido `space-10` · entre secciones de un artifact `space-12` · entre bloques de un detalle `space-20`.
- **Radios:** `radius-sm` 4 (checkbox, etiquetas) · `radius-md` 8 (campos, íconos, callouts) · `radius-lg` / `radius-media` 16 (notas, imágenes, Card de artifacts) · `radius-card` 24 (cards y paneles de las webs) · `radius-xl` 32 (tarjetas de servicios) · `radius-pill` (botones, OpenCue, chips de filtro) · `radius-none` (canvas, marco, sticky notes).

### Anatomía de una pieza profesional

1. `SkipLink` y `<main id="contenido" data-pdf-root>`.
2. Portada: `Hero` con eyebrow, título, bajada de una línea y `MetaList`.
3. Índice "En esta página" con `SideNav` flags si hay más de cuatro secciones.
4. Contexto: `Prose` + `Callout` con la idea en una oración.
5. Cómo se conecta: `Canvas` con `Steps` notes o `ProcessSteps`.
6. Contenido propio de la pieza.
7. Próximos pasos: `Timeline` o `ActionPlan`.
8. Cierre: `Button` primary en infinitivo + `DownloadPdf`.

---

## 6. Profundidad y elevación

| Nivel | Qué es | Token |
|---|---|---|
| 0 | La página | Sin sombra |
| 1 | Cards, tablas, planes | `shadow-card`: `0 1px 2px rgba(10,10,10,.04), 0 4px 16px rgba(10,10,10,.04)` · oscuro `0 1px 2px rgba(0,0,0,.4)` |
| 2 | Hover de cards que abren, menús, toast | `shadow-raised`: `0 2px 4px rgba(10,10,10,.06), 0 12px 32px rgba(10,10,10,.08)` · oscuro `0 4px 24px rgba(0,0,0,.6)` |
| 3 | `Dialog` | `shadow-raised` + fondo oscurecido |

Especiales: `shadow-glass` (panel de vidrio), `shadow-note` `0 2px 4px rgba(10,10,10,.12)` (sticky notes), `shadow-primary-hover` `0 4px 20px rgba(204,0,88,.4)`, `shadow-secondary` `0 2px 12px rgba(0,0,0,.04)`.

- Sombras de dos capas, teñidas con el negro de marca (`#0a0a0a`), nunca negro puro ni sombras duras.
- En oscuro, la elevación la da el cambio de superficie: `surface` → `surface-raised`.

### Movimiento

- Easing `cubic-bezier(.16,1,.3,1)`. 150ms tap · 250ms hover y estados · 450–550ms reveal · 700–800ms solo para momentos narrativos.
- Reveal: opacity 0→1 e y 20→0, una vez; stagger 0.05–0.1s.
- Secciones atadas al scroll (`animation-timeline: view()`): entran subiendo 48px y se desvanecen al salir.
- Solo se animan posición, escala y opacidad. Nada se mueve si no explica algo. Con `prefers-reduced-motion` todo queda quieto en su estado final.

---

## 7. Qué sí y qué no

### Sí

- Consultar el sistema antes de crear algo y usar lo que existe.
- Botones en infinitivo, sentence case, foco visible en `accent` (2px, offset 2px), controles de 44px.
- Estados con palabra, no solo color.
- Cada lista con su `EmptyState` escrito: qué pasa, por qué y cómo seguir.
- `DownloadPdf` en toda pieza (html2pdf.js 0.10.1 desde cdnjs; A4, tema claro, acordeones abiertos).
- `localStorage` dentro de `try/catch`, con claves `<pieza>:<sección>:<id>` que nunca se renombran.
- Lo que abre es un `<a href>` real. Decoración con `aria-hidden`.
- Probar en 375px y en los dos temas.

### No

- Inventar colores, fuentes, radios, sombras, íconos o componentes fuera del sistema (regla 0.1).
- Variantes de botón que no existen. Botones deshabilitados, ni nada que parezca un botón y no se pueda tocar.
- Etiquetas con forma de chip de filtro (píldora con borde) que no filtran.
- Emojis, flechas o símbolos de texto en lugar de íconos, signos de exclamación en la interfaz, bordes de color a la izquierda.
- Precios, valores o rangos en las webs (solo en una propuesta a un cliente).
- `accent-fill` o `#ff006e` como texto sobre claro. Cian como texto sobre claro.
- Tooltips. `Dialog` para contenido largo o información de solo lectura.
- Métricas sin fuente.

### Escritura

- Semiformal, en primera persona y en pasado para el trabajo propio ("Diseñé", "Construí"); plural si fue de equipo.
- En las webs y en Floe se le habla a quien lee de "tú"; en las propuestas, en tercera persona sobre el cliente; en las herramientas de uso propio, voseo.
- Oraciones de hasta 25 palabras. Cero emojis, cero exclamaciones, cero métricas sin fuente.
- Texto alternativo con la forma "Qué es: qué se ve".
- **Ubicación:** la ciudad de Florencia ("San Juan, Argentina") no va como su ubicación. Se dice que trabaja de forma remota y, bajo el título de una experiencia propia o remota, "Remoto". Sí se nombran la ubicación de clientes y empresas y los nombres propios que la contienen (Universidad Nacional de San Juan, Canal 13 San Juan). Vale para las webs, Floe, los datos estructurados y las propuestas.

---

## 8. Responsive

- Breakpoints: `sm` 40rem · `md` 48rem · `lg` 64rem · `xl` 80rem. Los tamaños cambian solo ahí.
- Mobile first. Header fijo de 61px en celular y 81px desde 768px (`header-h`), usado también como `scroll-margin`.
- Margen lateral de 24px en mobile.
- Áreas táctiles de 44px como mínimo.
- En escritorio, los diagramas van siempre horizontales; solo en pantallas chicas se apilan.
- Tablas en mobile: scroll horizontal con la primera columna fija.
- Floe (la burbuja de la asistente) abajo a la izquierda; en celular, solo el ícono si se puede, para convivir con WhatsApp.

---

## 9. Guía rápida para prompts

Para una pieza completa (propuesta comercial, plan de trabajo, benchmarking, caso de estudio o panel de herramienta), usá su receta: `docs/08-recetas.md` en el repo, pestaña "Recetas" en el kit. Trae la estructura, las reglas propias y los casos límite de cada pieza.

### Referencia exprés

```
Fondo claro #fafafa · oscuro #0a0a0a · cards #ffffff / #1a1a1a
Texto #111827 / #ffffff · muted #4b5563 / #9ca3af
Acción: botón #cc0058 con texto blanco, hover #a80048
Magenta texto: #cc0058 (claro) / #ff006e (oscuro)
Cian solo de detalle: #00b8d4 (claro) / #00e5ff (oscuro), nunca texto sobre claro
Space Grotesk 500 para títulos · Manrope 300/400/500 para texto
Grilla de 8 · botones y chips de filtro pill · etiquetas radio 4 · Lucide 1.5px
```

### Pieza nueva

```
Usá el sistema Floe Ecosystem (DESIGN.md y https://claude.ai/artifact/3Khgq7YsT3cGwtozahV8K9).
Armá [propuesta / plan de trabajo / benchmarking / caso] con su plantilla, sus componentes y su voz.
Incluí Descargar PDF. Si necesitás algo que el sistema no tiene, frená y preguntame antes de crearlo.
```

### Alinear algo que ya existe (en su chat de origen)

```
Alineá este artifact con Floe Ecosystem (DESIGN.md y https://claude.ai/artifact/3Khgq7YsT3cGwtozahV8K9).
No cambies contenido, lógica ni claves de localStorage.
Cambiá tokens, tipografía, componentes y textos para que sigan el sistema.
Listá los cambios y lo que no pudiste resolver con el sistema.
```

### Pantalla en Figma Make o Lovable

```
Seguí el DESIGN.md adjunto. Usá solo sus tokens y componentes.
Tema [claro/oscuro]. Mobile first, probá en 375px.
Si una pieza no existe en el sistema, dejala marcada y avisame en vez de inventarla.
```
````
