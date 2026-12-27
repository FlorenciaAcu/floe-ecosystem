# AGENTS.md · Floe Ecosystem

Instrucciones para cualquier agente de IA (Claude Code, Cursor, Codex, Copilot, etc.) que use este repo para diseñar o programar.

## Qué es este repo

El sistema de diseño de Florencia Acuña, Product Designer: une florenciaux.com, florenciaacuna.com, las propuestas comerciales y las herramientas de trabajo.
**Este repo es la fuente de verdad.** El kit navegable es una copia de uso interno del mismo sistema y se actualiza a partir de acá. Si algo no coincide, gana el repo.

## Orden de lectura

1. **[`DESIGN.md`](DESIGN.md)**: reglas, paleta, tipografía, componentes, layout, escritura. Su sección 0 son las reglas para agentes: se cumplen siempre.
2. **[`components/README.md`](components/README.md)**: índice de los componentes, agrupados, con qué es cada uno.
3. El `README.md` del componente que vas a usar: qué provee quien lo usa, cuándo va y cuándo no.
4. Si hace falta más contexto: `docs/` (voz y tono, fundamentos visuales, iconografía, productos, plantillas, herramientas, recetas).

## Mapa de archivos

Solo Florencia decide cambios en el sistema. Un agente que trabaja en otro proyecto usa estos archivos, no los modifica.

| Archivo | Para qué | Cómo se cambia |
|---|---|---|
| `DESIGN.md` | El sistema resumido para agentes | A mano; es el mismo bloque que `docs/07-exportar-prompt.md` |
| `tokens.json` | Fuente de los tokens: color (claro y oscuro), tipografía, espacios, radios, sombras, cada uno con su uso | A mano |
| `tokens.css` | Los mismos tokens como variables CSS (`--accent`, `--space-4`, `--radius-card`…) | Nunca a mano: se genera con `scripts/build_tokens_css.py` |
| `components/bundle.css` | Estilos de todos los componentes; usa las variables de `tokens.css` | A mano |
| `components/bundle.js` | Componentes React (UMD) en `window.FlorenciaUX` | A mano |
| `components/index.d.ts` | Props de cada componente React | A mano, junto con `bundle.js` |
| `components/<Nombre>/README.md` | Uso y límites de cada componente | A mano |
| `components/<Nombre>/preview.html` | Ejemplo de uso (se ve en el kit y en la galería; para uso suelto ver `examples/`) | A mano |
| `components/README.md` | Índice de componentes | Nunca a mano: se genera con `scripts/build_catalog.py` |
| `index.html` | La página pública de Floe Ecosystem | A mano, salvo colores, espacios, radios y componentes: se generan con `scripts/build_gallery.py` |
| `components/vista.html` | Carga un `preview.html` fuera del kit, para la galería | A mano |
| `docs/` | Las pestañas del kit en Markdown (`00-inicio.md` es su portada) | A mano |
| `assets/Isologo/` | Las 5 versiones del isologo FA, en webp | Se reemplazan por archivos nuevos |
| `examples/standalone.html` | Página mínima que carga tokens, estilos y componentes fuera del kit | A mano |

## Cómo usarlo al programar

**Página HTML o prototipo sin build.** Copiá el orden de carga de [`examples/standalone.html`](examples/standalone.html):
`tokens.css` → `components/bundle.css` → React 18 (`components/lib/`) → `components/bundle.js`. Después cada componente es `window.FlorenciaUX.<Nombre>`.

**Proyecto con su propio stack (React, Next.js, Tailwind, WordPress…).** No copies el bundle: es la referencia, no una librería instalable.
- Tomá los valores de `tokens.css` o `tokens.json` y mapealos a las variables o al tema del proyecto, con los mismos nombres.
- Reconstruí cada componente siguiendo su README, sus props en `index.d.ts` y sus clases en `bundle.css`.

**Florenciaux.com y florenciaacuna.com ya tienen su propia implementación.** En esos proyectos manda su código (`src/styles/globals.css` en florenciaux); este repo sirve para verificar que siguen el sistema.

## Reglas que más se rompen

- Usá solo tokens: nada de colores, tamaños o sombras sueltos en el código.
- Espacios, tamaños y radios en múltiplos de 8 (o 4).
- Tipografías: Space Grotesk para títulos y Manrope para texto. Nunca Inter.
- Íconos SVG de Lucide. Nada de emojis ni de símbolos de texto (↗ → ✓) como íconos.
- Nunca botones deshabilitados: si algo no se puede usar, va como texto.
- `Badge` es una etiqueta (sin borde, sin hover). `FilterChips` es una píldora con borde y siempre filtra. No se mezclan.
- El marco de Figma (esquinas con manijas) solo va donde lo indica `DESIGN.md`.
- Tema oscuro: `tokens.css` lo activa con `data-theme="dark"` en el contenedor.
- Si necesitás un componente, token o ícono que no existe en el sistema, no lo inventes: frená y preguntá (regla 1 de `DESIGN.md`).

## Cómo se mantiene

1. Los cambios se hacen primero acá, en este repo.
2. Si cambió `tokens.json` o algún componente, se regeneran los archivos derivados:

```
python scripts/build_tokens_css.py
python scripts/build_catalog.py
python scripts/build_gallery.py
```

3. Si cambió `DESIGN.md`, el mismo texto va en el bloque de `docs/07-exportar-prompt.md` (y al revés).
4. Commit y push.
5. En la misma pasada se actualizan las copias: el kit navegable (cada archivo `X` va a `project/X`, salvo la galería: `index.html`, `components/vista.html` y `.nojekyll`; `docs/00-inicio.md` va a `project/README.md` y el resto de `docs/*.md` a `project/*.md`) y la copia de `DESIGN.md` del portfolio.
