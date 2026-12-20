# MetaList

Datos rápidos clave-valor separados por hairlines, como los de los casos del portfolio: rol, fecha, autor, estado. Label en `ink-muted` 13px a la izquierda, valor en `ink` 15px.

- El consumidor provee: `items` (`{label, value}`), de 2 a 6 filas.
- Si falta un dato, se omite la fila: nunca "—" ni "Sin datos".
- En pantallas muy chicas el label pasa arriba del valor.
