# Table

Comparar varias cosas con los mismos criterios: modelos de un libro, opciones de una decisión, herramientas. Encabezados en Space Grotesk mayúsculas `accent`, primera columna como encabezado de fila, números a la derecha en cifras tabulares; scroll horizontal propio en mobile.

- El consumidor provee: `columns` (`key`, `label`, `num` para alinear números), `rows`, `caption` (qué compara, una línea) y `zebra` si tiene más de 6 filas.
- Hasta 5 columnas y celdas de una o dos líneas. Si cada celda necesita un párrafo, usar Cards.
- Para dos conceptos opuestos, `Shift` o dos `Card`; para datos que se comparan por tamaño, `BarList`.
- La primera columna queda fija al hacer scroll horizontal (mobile). Con más de 10 filas, sumar búsqueda o `FilterChips` arriba; antes de diseñarla, definir qué va a hacer la persona con la tabla: comparar, encontrar o actuar.

## Anatomía

| # | Parte | Va | Cómo es |
|---|---|---|---|
| 1 | Contenedor | Siempre | Región con scroll horizontal propio, que toma el foco con teclado y se nombra con el `caption`. Fondo `surface-raised`, borde `line`, `radius-lg` |
| 2 | Caption | Siempre | Qué compara, en una línea, arriba de la tabla. 12px en `ink-muted` |
| 3 | Encabezado de columna | Siempre | Space Grotesk 11px, peso 500, en mayúsculas y color `accent`, en una sola línea |
| 4 | Encabezado de fila | Siempre | La primera columna, en peso 600 y color `ink`. Queda fija al hacer scroll horizontal |
| 5 | Celda | Siempre | 15px en `ink-muted`, padding `space-3` / `space-6` y una línea `line` abajo (salvo en la última fila) |
| 6 | Celda numérica | Si hay números | Con `num`: alineada a la derecha, en Space Grotesk con cifras tabulares y color `ink` |
| 7 | Filas alternas | Más de 6 filas | Con `zebra`: las filas pares en `surface-sunken` |
