# BarList

Comparar cantidades sin una librería de gráficos: una fila por ítem con label, barra en `accent-fill` y valor en Space Grotesk. Sirve para porcentajes, tiempos, frecuencias, presupuestos.

- El consumidor provee: `items` (`label`, `value`, `valueLabel` ya formateado, `muted` para lo que es contexto), `max` (si no, el mayor) y `label`.
- Hasta 8 filas, ordenadas de mayor a menor salvo que el orden tenga sentido propio. El valor siempre escrito: la barra no es la única señal.
- Para un solo avance hacia una meta, `Progress`.
