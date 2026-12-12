# Badge

La etiqueta del sistema: una o dos palabras que dicen **qué es** algo (categoría, tipo, servicio, industria) o **en qué estado está**. Texto de 12px, `radius-sm`, fondo suave, sin borde. El tono significa algo: **neutral** = categoría o metadata, **accent** = nuevo o en foco, **success** = completado, **warning** = pendiente, **danger** = error/vencido. En los casos de florenciaacuna.com, servicio e industria usan sus tonos propios (ver `CaseCard`).

- El consumidor provee: `children` (texto, nunca sólo color), `tone`, y `dot` si el estado es "vivo" (en curso).
- Siempre texto: el color nunca es la única señal.
- Es una etiqueta, no un control: sin hover, sin cursor de mano, sin forma de píldora con borde. Lo que se toca para filtrar es `FilterChips`.
- La categoría puede ir como Badge neutral o como eyebrow; elegí una forma por vista y repetila.
- No: badges como botones o links; un badge que repite el título.
