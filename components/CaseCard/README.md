# CaseCard

La tarjeta de caso de florenciaacuna.com (`/casos/` y el home) y la ficha que se abre al tocarla.

- **Tarjeta (`.fe-case`):** imagen 2:1, `OpenCue` arriba a la derecha, título 18, una línea de descripción y los tags. Toda la tarjeta es el link; al pasar el mouse el borde pasa a magenta y sube 2px.
- **Tags (`.fe-tag`):** los tonos propios de la consultora, una variante de `Badge`. `service` (magenta suave) para el servicio y `industry` (cian suave) para la industria. Radio chico y sin borde: no son botones ni filtros.
- **Ficha (`.fe-sheet`):** nombre y botón de cerrar, los mismos tags, "Sobre el proyecto", "Sobre el cliente" y las acciones "Ver caso de estudio" (principal) y "Ver sitio" (secundaria). En mobile se abre como hoja desde abajo.
- **Si falta un dato, se oculta el campo:** sin sitio público no hay "Ver sitio"; nunca se muestra un botón deshabilitado.
- **No:** precios, métricas sin documentar, más de dos tags por tarjeta.
