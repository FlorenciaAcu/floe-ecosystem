# Table

Comparar varias cosas con los mismos criterios: modelos de un libro, opciones de una decisión, herramientas. Encabezados en Space Grotesk mayúsculas `accent`, primera columna como encabezado de fila, números a la derecha en cifras tabulares; scroll horizontal propio en mobile.

- El consumidor provee: `columns` (`key`, `label`, `num` para alinear números), `rows`, `caption` (qué compara, una línea) y `zebra` si tiene más de 6 filas.
- Hasta 5 columnas y celdas de una o dos líneas. Si cada celda necesita un párrafo, usar Cards.
- Para dos conceptos opuestos, `Shift` o dos `Card`; para datos que se comparan por tamaño, `BarList`.
- La primera columna queda fija al hacer scroll horizontal (mobile). Con más de 10 filas, sumar búsqueda o `FilterChips` arriba; antes de diseñarla, definir qué va a hacer la persona con la tabla: comparar, encontrar o actuar.
