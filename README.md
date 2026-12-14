# Floe Ecosystem

Sistema de diseño profesional de Florencia Acuña, Product Designer: el que une florenciaux.com, florenciaacuna.com, las propuestas comerciales y las herramientas de trabajo (Radar, Ideas, Motion Library y Floe, la asistente virtual).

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
| `docs/` | Las pestañas del kit: voz y tono, fundamentos visuales, iconografía, productos, plantillas y herramientas |
| `assets/Isologo/` | Las 5 versiones del isologo FA |
| `examples/` | Una página que usa el sistema fuera del kit |
| `scripts/` | Generan `tokens.css` y el índice de componentes |

## De dónde sale

El original vive en el artifact [Floe Ecosystem](https://claude.ai/artifact/3Khgq7YsT3cGwtozahV8K9). Este repo es su copia: cada cambio se hace primero en el artifact y después se copia acá, en la misma pasada. Si algo no coincide, gana el artifact. El paso a paso está al final de `AGENTS.md`.
