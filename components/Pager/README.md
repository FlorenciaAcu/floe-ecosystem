# Pager

Avanzar y retroceder entre secciones o pasos de un recorrido, al pie del contenido. Anterior (secondary) · puntos · Siguiente (primary); el punto activo se estira a 22px en `accent`.

- El consumidor provee: `count`, `value` (índice actual, desde 0), `onChange`, y opcional `labels` (nombre de cada sección, para lectores de pantalla), `prevLabel` y `nextLabel`.
- `nextVariant="secondary"` cuando la vista ya tiene su propio primary (por ejemplo "Otra frase"): manda la regla de un solo primary por vista.
- `variant="links"` para cuadernos y artifacts con muchas secciones: en lugar de puntos, dos cards "Anterior" / "Siguiente" con el nombre de la sección (de `labels`) y el `OpenCue`. Es la variante por defecto para lectura larga: los puntos no escalan más allá de 5–6 secciones.
- En los extremos, el botón que no aplica no se muestra (nunca aparece apagado). Va separado del contenido por una hairline `line`.
