# Iconografía

Los íconos del Floe Ecosystem son de **Lucide** (los mismos del portfolio): línea de 1.5px, puntas redondeadas, sin rellenos ni colores múltiples. La mayoría de los textos funciona sin íconos; un ícono entra solo si ayuda a reconocer algo más rápido que la palabra.

## Cómo cargarlos en un artifact

```html
<script src="https://cdn.jsdelivr.net/npm/lucide@0.383.0/dist/umd/lucide.min.js"></script>
<i data-lucide="book-open" aria-hidden="true"></i>
<script>lucide.createIcons({ attrs: { 'stroke-width': 1.5 } });</script>
```

Versión fija (0.383.0). Los componentes del kit que llevan ícono (OpenCue, IconButton, Apply, DownloadPdf, Shift) ya los traen dibujados y no necesitan Lucide.

## Tamaños

| Tamaño | Uso | Ejemplo |
|---|---|---|
| 16px | Junto a texto chico: badges, metadata, la flecha del OpenCue | `<i data-lucide="calendar" class="w-4 h-4">` |
| 20px | Botones, ítems de navegación, IconButton | Descargar PDF, menú, tema |
| 24px | Íconos protagonistas: estados vacíos, encabezados de `Apply` grandes | Un libro en un `EmptyState` |
| 40px (contenedor) | Círculo con ícono de 16px adentro: OpenCue y destacados | La flecha "esto se abre" |

Nunca más de 24px para el ícono en sí: si algo necesita ser más grande, es una ilustración o un `Sticker`.

## Colores

| Token | Uso |
|---|---|
| `ink-muted` | El color por defecto: íconos que acompañan texto. |
| `ink` | Íconos que son la única etiqueta de un control (IconButton). |
| `accent` | Íconos destacados y activos: favorita marcada, ítem activo, el ícono de `Apply`. |
| `accent-fill` + `on-accent` | Relleno del contenedor al pasar el mouse (OpenCue): ícono en `on-accent`. |
| `success`, `warning`, `danger` | Íconos de estado, siempre con la palabra al lado. |

Sobre secciones oscuras, los íconos van en `ink` (que ahí es blanco) o `ink-muted`; el magenta `accent` se mantiene para el estado activo.

## Íconos comunes

| Lucide | Significa | Dónde |
|---|---|---|
| `arrow-up-right` | Esto se abre | OpenCue, links a otra vista |
| `menu` / `x` | Abrir / cerrar | Topbar, drawer, diálogos |
| `chevron-left` / `chevron-right` | Anterior / siguiente | Pager, carruseles |
| `download` | Descargar | Descargar PDF |
| `file-text` | Documento | Exportar .md, CV |
| `copy` | Copiar | Copiar email, copiar como Markdown |
| `search` | Buscar | Filtros con búsqueda |
| `sun` / `moon` | Tema claro / oscuro | Topbar |
| `star` | Favorito | Frases favoritas |
| `trash-2` | Borrar | Solo dentro de un `Dialog` de confirmación |
| `calendar` | Fecha, agendar | Timeline, agendar videollamada |
| `house` / `briefcase` | Vida personal / trabajo | `Apply` |
| `message-circle` | Mensaje | Contacto (WhatsApp lleva su logo propio, no un ícono de Lucide) |
| `circle-check` en círculo magenta suave | Incluido | Tabla comparativa de las propuestas (se llena de magenta al pasar el mouse por la fila) |
| `layers` | Sistema, capas | Design systems en un caso |
| `users` | Equipo, usuarios | Contexto de un caso |


## Íconos de estado

| Lucide | Estado | Color |
|---|---|---|
| `circle-check` | Hecho, leído, guardado | `success` |
| `circle-alert` | Atención, pendiente | `warning` |
| `circle-x` | Error | `danger` |
| `info` | Nota | `accent` |
| `loader-circle` | Cargando (gira) | `ink-muted` |

## Ícono y texto

- Ícono a la izquierda del texto, centrado verticalmente, con 8px de separación (12px si el texto es grande).
- En un botón, el ícono acompaña al verbo ("Descargar PDF" con `download`), nunca lo reemplaza, salvo en IconButton con `aria-label`.
- Decorativo siempre con `aria-hidden="true"`; si el ícono es la única etiqueta, el control lleva `aria-label` con el verbo.

## No

- Emojis en lugar de íconos.
- Íconos rellenos, en dos colores o de otra librería mezclados con Lucide.
- Un ícono por cada ítem de una lista de texto: si todos lo tienen, ninguno se destaca.
- Íconos que solo decoran un título.
