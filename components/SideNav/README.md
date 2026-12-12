# SideNav

La navegación de un artifact largo o de lectura (cuadernos de estudio, guías, documentación) con más de 5 secciones, o cuando las secciones tienen nombres largos. En desktop (≥920px) es un sidebar sticky de 260px con borde `line`; en mobile, una topbar de 56px con botón de índice que abre un drawer desde la derecha.

- El consumidor provee: `title` (nombre del artifact), `subtitle`, `items` (`{id, label, number?}`), `value` + `onChange` con la sección activa. Envolver el layout en `.fa-shell` y poner el contenido al lado: `<div class="fa-shell"><SideNav/><main/></div>`.
- Item activo en `accent-soft`; número opcional en Space Grotesk `accent`.
- `group` en los items los agrupa bajo un rótulo ("Parte 1 · El producto"); `done` muestra una tilde en `success` (y "leído" para lectores de pantalla); `showProgress` suma al pie la barra "Leído · 4 de 9". El drawer se cierra con Escape, con el scrim o al elegir una sección.
- `variant="flags"`: los ítems son pestañas de colores (`flag-1` a `flag-5`, en orden) pegadas al borde de una hoja, como el índice "En esta página" del portfolio; la actual sobresale con `shadow-note`. Es la variante de los cuadernos de estudio.
- Con 2 a 5 vistas cortas, usar `Tabs`. Combinar con `Pager` al pie de cada sección.
