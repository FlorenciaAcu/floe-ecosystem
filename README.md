# Floe Ecosystem

El ecosistema de diseño de Florencia Acuña, Product Designer: la familia de productos y el sistema que los mantiene unidos. Cómo se ven, cómo hablan, cómo funcionan y cómo se conectan entre sí.

Un sistema de diseño ordena componentes. Este repo ordena además cómo se escriben, qué plantillas salen de ellos y qué productos los usan, y lo deja en un archivo que una IA puede leer para diseñar con los mismos criterios.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/mapa-oscuro.png"><img src="assets/readme/mapa-claro.png" alt="Cómo está organizado Floe Ecosystem: cinco capas en fila (fundamentos, componentes, voz y tono, plantillas y productos) y, debajo, DESIGN.md, que las reúne en un solo archivo para la IA" width="100%"></picture>

**[Ver la página de Floe Ecosystem](https://floe-ecosystem.vercel.app)**: presentación, fundamentos, movimiento y todos los componentes en vivo.

## Qué une

- **[florenciaux.com](https://www.florenciaux.com)**: el portfolio. "El escritorio", con acento magenta.
- **[florenciaacuna.com](https://www.florenciaacuna.com)**: la consultora. "El estudio", con acento cian.
- **Propuesta comercial**: la plantilla web con la que se presenta una propuesta a un cliente, en español y en inglés.
- **Floe**: la asistente virtual que orienta a quien llega a la consultora.

Cada producto tiene su personalidad; el sistema es uno. La regla para cada cambio: si es sistema, va en todos los productos; si es personalidad, cada producto decide.

## Para usarlo con una IA

- **[`DESIGN.md`](DESIGN.md)**: el sistema completo en un solo archivo. Pasale este link o el archivo a Claude, Cursor, Figma Make, Lovable o cualquier otra IA antes de pedirle algo.
  Link directo al texto: `https://raw.githubusercontent.com/FlorenciaAcu/floe-ecosystem/main/DESIGN.md`
- **[`AGENTS.md`](AGENTS.md)**: si la IA va a programar. Dice qué leer, en qué orden y cómo usar tokens y componentes en código. Claude Code lo lee solo desde `CLAUDE.md`.

## Qué hay

| Carpeta o archivo | Qué es |
|---|---|
| `DESIGN.md` | El resumen para agentes de IA |
| `AGENTS.md` | Instrucciones para agentes que programan |
| `tokens.json` · `tokens.css` | Colores (tema claro y oscuro), tipografía, espacios, radios y sombras; en JSON y como variables CSS |
| `components/` | Índice en [`components/README.md`](components/README.md); un `README.md` y un `preview.html` por componente; `bundle.css`, `bundle.js` e `index.d.ts` |
| `docs/` | La [descripción general](docs/00-inicio.md) y las pestañas del kit: voz y tono, fundamentos visuales, iconografía, productos, plantillas y herramientas |
| `assets/Isologo/` | Las 5 versiones del isologo FA |
| `assets/readme/` | El mapa de arriba y su fuente (`mapa.html`) |
| `examples/` | Una página que usa el sistema fuera del kit |
| `index.html` | La página pública: presentación, fundamentos, movimiento y todos los componentes en vivo |
| `scripts/` | Generan `tokens.css`, el índice de componentes y las listas de la página pública |

## De dónde sale

**Este repo es la fuente de verdad.** El kit navegable, con cada componente en vivo, es una copia de uso interno: cada cambio se hace primero acá y después se copia al kit, en la misma pasada. Si algo no coincide, gana el repo. El paso a paso está al final de `AGENTS.md`.
