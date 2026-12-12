# Accordion

Contenido largo que se lee por partes: capítulos, módulos, preguntas. Cada item es una card (`surface-raised`, `radius-lg`) con número en Space Grotesk `accent`, en dos dígitos, título `heading` y bajada en `ink-muted`; se abre con el `<details>` nativo.

- El consumidor provee: `items` (`{id, number?, title, subtitle?, content}`) y `defaultOpen` (ids abiertos al cargar). Dentro de `content` puede ir texto, `Quote`, `Checklist` o `Callout`.
- `done: true` muestra el badge "Leído" (o `doneLabel`) junto al título. Para marcarlo, adentro del capítulo va un `Button` secondary con `aria-pressed`: "Marcar como leído".
- Todos cerrados por defecto salvo el primero cuando es una guía para leer en orden.
- No: acordeones anidados; esconder información crítica o un CTA adentro.
