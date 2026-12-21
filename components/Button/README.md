# Button

La acción de la pantalla. **primary** (relleno `accent-fill`, texto `on-accent`) una sola vez por vista, para lo que el artifact está para hacer; **secondary** para la alternativa; **ghost** para acciones terciarias o dentro de cards; **danger** sólo para borrar o resetear datos; **inverse** para acciones secundarias dentro de una superficie inverse (Card `tone="inverse"`): transparente, texto `surface`, borde `line-inverse`. Dentro de inverse, ghost no se lee: usar inverse.

- El consumidor provee: `children` (verbo primero, sentence case: "Guardar cambios", "Ver detalle"), `onClick`, y opcionalmente `size="sm"`, `block` (ancho completo, útil en mobile) o `as="a"` + `href`.
- Admite `aria-pressed` para acciones que se activan y desactivan ("Guardar favorita"): en inverse, el estado activo lleva el borde en `surface`.
- Altura mínima 44px (36px en sm) para tacto en mobile.
- No: íconos decorativos, emojis, MAYÚSCULAS, dos primary juntos.
- **Nunca se ve apagado** (regla de todo el ecosistema). Si hay una acción en curso, el botón cambia su texto ("Preparando el PDF…") e ignora los clics de más sin perder color; si no aplica, no se muestra. Para completar un formulario, el botón queda activo y los errores aparecen en cada campo al enviar. Ver Fundamentos visuales, "Botones deshabilitados".

## Anatomía

| # | Parte | Va | Cómo es |
|---|---|---|---|
| 1 | Contenedor | Siempre | Píldora (`radius-pill`), 44px de alto (36px en `sm`), padding lateral `space-8` (`space-4` en `sm`, `space-3` en ghost) y borde de 1px según la variante |
| 2 | Ícono | Opcional | Lucide de 18px antes del texto, separado por `space-2`. Solo si ayuda a reconocer la acción (descargar, agregar) |
| 3 | Texto | Siempre | 14px, peso 500 (13px en `sm`), verbo en infinitivo y sentence case |
