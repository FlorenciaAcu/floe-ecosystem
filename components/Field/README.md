# Field

Input con label arriba, hint o error abajo. Borde `line-strong`, fondo `surface-raised`, 44px de alto, `radius-md`.

- El consumidor provee: `label` (siempre visible, nunca sólo placeholder), props de input (`value`, `onChange`, `type`, `placeholder`), `hint` o `error`, y `multiline` para textarea.
- El error se escribe en `danger` con texto que dice cómo resolverlo.
- No: labels flotantes, placeholders como instrucción única.
- Los errores se muestran al enviar o al salir del campo, nunca mientras se escribe por primera vez, y dicen cómo resolverlo. No hay tooltips: la ayuda va visible en `hint`.

## Anatomía

| # | Parte | Va | Cómo es |
|---|---|---|---|
| 1 | Label | Siempre | Arriba del control, unido a él. 13px, peso 500, color `ink` |
| 2 | Control | Siempre | `input`, o `textarea` con `multiline`. 44px de alto, padding lateral `space-3`, `radius-md`, borde `line-strong`, fondo `surface-raised`, texto de 15px; el placeholder en `ink-muted` |
| 3 | Ayuda o error | Opcional | Uno solo por vez, debajo del control y anunciado por lector de pantalla. La ayuda va en 12px `ink-muted`; el error, en 12px peso 500 `danger`, y el borde del control también pasa a `danger` |

Entre las partes hay `space-2`.
