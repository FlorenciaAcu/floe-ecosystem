# IconButton

Una acción de un solo ícono, sobre todo en la topbar y en cards: menú, tema, favorita, exportar. 44px, `radius-md`, borde `line-strong`; `ghost` sin borde para usar dentro de cards.

- El consumidor provee: `icon` (`menu`, `close`, `sun`, `moon`, `star`, `download`, `copy`, `search`), `label` (obligatorio: se lee en voz alta y como `title`; no hay tooltips propios), `onClick`, y `pressed` si alterna (la estrella se rellena en `accent`).
- Íconos de línea de 1.5px, igual que Lucide en el portfolio.
- Si la acción no es obvia por el ícono, usar `Button` con texto.
