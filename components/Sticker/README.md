# Sticker

Los stickers de florenciaux.com, los mismos dibujos de `Stickers.tsx`: gato, taza, pizza, papas, natación, pilates, laptop, bandera, y los de cliente (surtidor, código, salud, agro, cilindro, casa, balanza). Borde blanco grueso y sombra corrida en vector puro; se inclinan un poco al pasar el mouse.

- El consumidor provee: `name`, `size` (84 por defecto), `rotate` (entre -12 y 12) y `label` solo si el sticker dice algo que no está en el texto (si no, es decorativo y queda `aria-hidden`). `caption` opcional.
- Uno o dos por pantalla: portada (`Hero`), estado vacío (`EmptyState`) o cierre de una sección. Son el toque personal con humor; no ilustran datos.
- Los personales (gato, taza, pizza, papas, natación, pilates) cuentan quién es Florencia; los de cliente (surtidor, código, salud, agro, cilindro, casa, balanza) acompañan la portada de un caso. Son personalidad del portfolio: en la consultora no se usan.
- Nunca con `filter` o `drop-shadow` CSS (traban el render), nunca recoloreados.
