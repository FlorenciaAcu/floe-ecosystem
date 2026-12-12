# Field

Input con label arriba, hint o error abajo. Borde `line-strong`, fondo `surface-raised`, 44px de alto, `radius-md`.

- El consumidor provee: `label` (siempre visible, nunca sólo placeholder), props de input (`value`, `onChange`, `type`, `placeholder`), `hint` o `error`, y `multiline` para textarea.
- El error se escribe en `danger` con texto que dice cómo resolverlo.
- No: labels flotantes, placeholders como instrucción única.
- Los errores se muestran al enviar o al salir del campo, nunca mientras se escribe por primera vez, y dicen cómo resolverlo. No hay tooltips: la ayuda va visible en `hint`.
