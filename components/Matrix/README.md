# Matrix

Una matriz 2×2 para ubicar ideas según dos ejes: urgente/importante, impacto/esfuerzo, valor/riesgo. Cuatro celdas en `surface-raised` con título en Space Grotesk; la celda a la que apunta el libro va en `accent-soft` (`focus`). Ejes en Space Grotesk.

- El consumidor provee: `cells` en orden arriba-izquierda, arriba-derecha, abajo-izquierda, abajo-derecha (`title`, `text`, `eyebrow`, `focus`), `x` y `y` (`low`, `high`, `label`), `label` y opcional `caption` con la lectura de la matriz.
- Una sola celda en foco. Si los ejes no son dos variables reales, no es una matriz: usar `Table`.
