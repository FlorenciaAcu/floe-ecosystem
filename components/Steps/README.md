# Steps

Cualquier secuencia numerada: un modelo en etapas, un recorrido de capítulos, un método (WOOP, doble diamante). Número en Space Grotesk `accent` (dos dígitos), título y descripción en Manrope. Para un acrónimo (WOOP, SMART), `number` acepta la letra: `{number: "W", title: "Wish"}`.

- El consumidor provee: `items` (`{title, description?, number?}`) y `layout`:
  - `list` (default): recorrido vertical con hairlines, para índices y mapas.
  - `row`: 2 a 4 etapas en una banda horizontal (en mobile se apila), para modelos tipo A → B → C.
  - `grid`: tiles en `surface-sunken` con números en degradado de marca (magenta → cian, como "Cómo trabajo"), para métodos de 4+ pasos.
  - `notes`: sticky notes amarillo, rosa y celeste unidas por conectores magenta con punta de flecha, como "Cómo se conecta" en el portfolio. Para un sistema o un modelo donde una cosa lleva a la otra. Va sobre un `Canvas`. Horizontal desde 720px.
- `start` cambia el primer número; `numbered={false}` los oculta en `row`.
- No: flechas decorativas entre pasos, íconos en lugar de números.
