# Card

La unidad de contenido de todo artifact: un tema, una decisión, un item. Fondo `surface-raised`, borde `line`, `radius-lg`, padding `space-6`, sombra `shadow-card`.

- El consumidor provee: `title` (Space Grotesk, estilo `heading`), opcional `eyebrow` (overline en `accent`), `children` (cuerpo en `ink-muted`), `footer` (metadata + badges) y `href` (link real) u `onClick` si la card entera abre algo: entonces lleva el `OpenCue` arriba a la derecha y, al pasar el mouse o con foco, el borde pasa a `accent` y el círculo se llena. El marco de selección de Figma no va en las cards: está reservado para la cabecera de los detalles y "Cómo se conecta". La card entera es el link: sin "Ver más" adentro.
- `tone` cambia el peso de la card:
  - `default`: el caso general.
  - `soft`: fondo `accent-soft` sin borde ni sombra, para la idea madre o un resumen que tiene que destacarse dentro de una grilla. Una por sección.
  - `inverse`: fondo `ink` con texto `surface`, para un único momento protagonista por vista (frase del día, resultado final). Adentro, la acción principal es Button primary y las secundarias son Button inverse; el foco de teclado va en `surface`.
- Grilla: una columna en mobile, `auto-fit minmax(180–280px)` en desktop, gap `space-4`.
- La categoría va como `eyebrow` o como `Badge` neutral en el `footer`; una forma por grilla.
- No: bordes de color a la izquierda, gradientes, cards dentro de cards, emojis como ícono.
- Una card con `href` u `onClick` no lleva botones ni links adentro: dos acciones encimadas confunden y rompen la navegación con teclado. Si necesita varias acciones, sin `href` y con las acciones en el `footer`.

## Anatomía

| # | Parte | Va | Cómo es |
|---|---|---|---|
| 1 | Contenedor | Siempre | `article`, o `a` / `button` si abre algo. Fondo `surface-raised`, borde `line`, `radius-lg`, sombra `shadow-card`, padding `space-6` y `space-3` entre las partes |
| 2 | Eyebrow | Opcional | Space Grotesk 12px en mayúsculas, color `accent`. La categoría, si no va como `Badge` en el pie |
| 3 | Título | Siempre | `h3` en Space Grotesk 20px, peso 500, color `ink` |
| 4 | Cuerpo | Opcional | El contenido de la card, en `ink-muted` |
| 5 | Pie | Opcional | Metadata y `Badge`, 12px en `ink-muted`, con una línea `line` arriba y `space-3` de separación |
| 6 | OpenCue | Si abre algo | Círculo de 40px con borde `line-strong` y flecha de 16px, arriba a la derecha. La card deja 48px libres a la derecha para que no lo tape el texto. Al pasar el mouse o con foco, se llena de `accent-fill` y el borde de la card pasa a `accent` |
