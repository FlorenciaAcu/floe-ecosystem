# Fundamentos visuales

Los cimientos que comparten todos los lugares del ecosistema: color, tipografía, espacio, forma, movimiento y accesibilidad. Los valores exactos están en los tokens (Colores, Tipografía, Espaciado, Radios y Sombras); acá está cuándo y por qué usar cada uno.

## Color

- Dos fondos, dos temas: **Sección clara** (`surface` #fafafa, `surface-subtle`, `surface-elevated`) y **Sección oscura** (`surface` #0a0a0a): Hero, CTA de cierre, Footer y DetailHero. Toda sección oscura lleva `data-header-theme="dark"`, o el header queda ilegible.
- Texto en `ink`; secundario en `ink-secondary`; chico y metadata en `ink-muted`. Sobre claro, nunca grises más claros que `ink-muted` (gray-600) para texto.
- **Magenta, dos tonos:** `accent` (#cc0058 sobre claro, #ff006e sobre oscuro) es el magenta para texto, numeración, eyebrows y foco; `accent-fill` (#cc0058) rellena el botón primary en ambos fondos. #ff006e nunca va como texto sobre claro.
- `brand-cyan` es un detalle, nunca texto sobre claro: manijas del marco, el punto que recorre los conectores, el degradado de los números de Cómo trabajo.
- Hairlines en `line`; bordes de OpenCue y canvas en `line-strong` (decorativo: lo que lleva el significado es la flecha).
- Los colores de sticky notes (`note-*`) y pestañas del índice (`flag-*`) van siempre en el mismo orden.
- **Cada lugar tiene su acento de personalidad:** magenta en florenciaux.com y en las propuestas; cian en superficies e ilustraciones de florenciaacuna.com. El magenta queda siempre para las acciones, en todos los lugares.

## Tipografía

Solo dos familias:
- **Space Grotesk**: títulos (`hero-title`, `type-display`, `type-h1`, `type-h2`, `type-h3`, `type-title-compact`), números y detalles "de código". **Un solo peso, 500**, con letras juntas: mezclar 700, 400 y 300 se leía como "muchas tipografías". La jerarquía la da el tamaño.
- **Escala v2 (2026-11-29)**, igual en florenciaux.com y florenciaacuna.com: hero 30 → 60px (el único título grande); sección (`type-h1`) 26 → 38; bloque (`type-h2`) 22 → 30; subbloque (`type-h3`) 20 → 24; título de página de detalle y de /casos/ 34 → 54; título de tarjeta 18 con descripción de 14,5. El texto corrido sigue en 16px.
- **Manrope**: todo lo demás, un peso más liviano que lo habitual: texto corrido 300 (`type-body`, `type-s1`), chico 400 (`type-caption`), medium 400, semibold 500.
- **Eyebrow** (`type-eyebrow`, mayúsculas, `accent`): categoría o contexto que el título no contiene ("Combustible" sobre Cintelink). Si anuncia o repite el título, no va.

## Forma, espacio y layout

- **page-container** (`content-wide` 80rem + `space-6` a los costados) es el único eje horizontal; toda sección del home lo usa como contenedor exterior. Lectura en `content-reading`; textos cortos en `content-narrow`.
- **Grilla de 8 puntos (2026-11-29), en las dos webs:** espacios, tamaños de componentes y radios en múltiplos de 8, o de 4 para pasos finos (4, 8, 12, 16, 24, 32, 40, 48, 56, 64…). Nada de `clamp()` ni `vh` en espaciados: pasos fijos por breakpoint. Excepciones: líneas de 2px, círculos y el header de WordPress de la consultora (81px).
- **Una sección = una pantalla:** cada sección del home ocupa el alto visible bajo el header (`calc(100svh - header-h)`), con el contenido centrado y `space-14` como padding mínimo; al llegar desde el menú queda justo debajo del header. Si el contenido no entra (en celular, Sobre mí o Experiencia), la sección crece: nunca se recorta. Título → intro `space-5`; intro → contenido `space-10`.
- Radios: botones y OpenCue en `radius-pill`; campos e íconos `radius-md` (8); imágenes `radius-media` (16); cards y tarjetas de contacto `radius-card` (24); tarjetas de servicios `radius-xl` (32). Las formas de herramienta (canvas, marco, sticky notes) van rectas (`radius-none`).
- **Línea punteada fina** (1px, gris) = informativo o esbozo, nunca un botón: banner hacia la otra web, tarjetas de "Formas de trabajar", lo que incluye cada servicio.
- Profundidad con vidrio (`glass`, blur 16px) y sombras suaves (`shadow-glass`, `shadow-note`); nada de sombras duras.

## Movimiento

- Easing expo-out `[0.16, 1, 0.3, 1]` en toda entrada. Duraciones: 150ms tap, 250ms hover y estados, 450–550ms reveal de secciones, 700–800ms solo para momentos narrativos (splash, dibujo de un diagrama).
- Reveal de elementos: opacity 0→1 e y 20→0, una vez. Stagger de 0.05–0.1s en listas. Botones: scale 0.96 al tocar.
- **Transiciones entre secciones (2026-11-29), en las dos webs:** ligadas al scroll con CSS (`animation-timeline: view()`). Al entrar, el contenido de la sección sube 48px, crece de 0.97 a 1 y aparece (primeros 360px); al salir por arriba se desvanece hasta 0.2 y sube 32px (últimos 240px). No llevan los heros ni Servicios de la consultora, que conserva su animación propia. Donde algo `position: fixed` vive adentro (un modal), solo cambia la opacidad. Sin soporte (Firefox anterior a la versión 159) o con "reducir movimiento", la sección queda quieta.
- `prefers-reduced-motion` en dos capas: `MotionConfig reducedMotion="user"` y una media query que congela blobs y pulsos CSS.

### Tres tipos de movimiento

- **Respuesta:** confirma lo que la persona hace (hover, foco, toque), entre 150 y 250ms.
- **Entrada:** ordena la lectura cuando algo aparece en pantalla.
- **Escena:** cuenta algo que con texto solo cuesta (un proceso, una herramienta en uso); corre en bucle y se pausa al pasar el mouse o con el teclado.

Solo se animan posición, escala y opacidad; nada se mueve si no explica algo; con "reducir movimiento" todo queda quieto mostrando su estado final; el texto real nunca vive solo dentro de una animación.

## Accesibilidad

Foco visible en `accent` (2px, offset 2px); `accent` pasa 5.4:1 sobre claro y 5.2:1 sobre negro. Lo que abre es siempre un `<a href>` real. Decoración con `aria-hidden`.

## Buenas prácticas UX/UI

Criterios de diseño que este sistema sigue y que conviene aplicar en cada artifact. Están aprendidos de **uiFromMars** (https://uifrommars.com), el sitio de Cris Busquets sobre diseño de producto en español, sobre todo de su mapa de Fundamentos de UI (https://uifrommars.com/mapas/fundamentos-de-ui/). Acá están resumidos con palabras propias y bajados a los componentes y tokens de Floe Ecosystem.

### 1. Consistencia: misma función, misma forma

La consistencia no es un fin: sirve para que quien usa el artifact entienda cómo funciona algo porque se parece a otra cosa que ya usó. No es solo visual; también es funcional (lo que hace un control), narrativa (cómo se cuenta) y jerárquica (qué pesa más).

**En este sistema:**
- Mismo componente para la misma función en todos los artifacts: lo que abre otra vista lleva `OpenCue`; lo que confirma algo destructivo, `Dialog`; un estado, `Badge`.
- Patrones conocidos antes que inventos: tabs, acordeones, chips de filtro, paginación.
- Romper la consistencia solo con una razón que se pueda explicar, y documentarla.

### 2. Jerarquía tipográfica

La jerarquía le dice a quien lee en qué fijarse primero. Se arma con tamaño, peso, color y espacio, en ese orden, y empieza por leer el contenido de verdad antes de diseñarlo.

**En este sistema:**
- Un solo título grande por vista (`display` o `hero`); las secciones bajan un escalón (`title`), las cards otro (`heading`).
- El color secundario (`ink-muted`) baja el peso de la metadata sin achicarla de más.
- Antes de dar por terminado un artifact, releerlo con la jerarquía aplicada: si el ojo no sabe dónde ir, sobra un nivel.

### 3. Retícula de 8 y ritmo vertical de 4

El espaciado en múltiplos de 8 ordena el layout; para el texto conviene una retícula de 4, más fina, que sigue siendo compatible con la de 8. Cuando los interlineados y los espacios caen sobre la misma retícula, el texto se lee más cómodo y la página se siente prolija.

**En este sistema:**
- Todos los espacios son múltiplos de 4 (tokens `space-*`).
- Todos los interlineados de los estilos de artifacts son múltiplos de 4: 16, 20, 24, 28, 36, 44, 68. Se ajustaron en esta versión (antes había 23, 26 y 34).
- Si un texto necesita otro tamaño, se elige el interlineado múltiplo de 4 más cercano.

### 4. Sombras y elevación

Las sombras dan jerarquía: dicen qué está encima de qué y sugieren que algo se puede tocar. Se ven bien cuando no son negras puras, cuando cada nivel de elevación tiene su sombra y cuando combinan una sombra corta y una larga.

**En este sistema:**
| Nivel | Qué es | Token |
|---|---|---|
| 0 | La página | sin sombra |
| 1 | Cards, tablas, planes | `shadow-card` |
| 2 | Hover de cards que abren, menús, toast | `shadow-raised` |
| 3 | `Dialog` | `shadow-raised` + fondo oscurecido |

Las sombras del kit combinan dos capas (una corta y una difusa) teñidas con el negro de la marca (#0a0a0a) en lugar de negro puro. En el tema oscuro, donde la sombra casi no se ve, la elevación la da el cambio de superficie: `surface` → `surface-raised`.

### 5. Cards

Una card agrupa cosas relacionadas en una sola unidad (proximidad, semejanza, dirección común). No todos sus elementos son obligatorios, pero sí tiene que quedar claro qué es lo principal y qué hacer con ella.

**En este sistema:**
- Una idea por card, con título; la categoría va como eyebrow o como `Badge` neutral, una forma por grilla.
- Si la card entera abre algo (`href` u `onClick`), no lleva botones ni links adentro: dos acciones encimadas confunden y rompen la accesibilidad. Si necesita varias acciones, la card no es un link y las acciones van en el `footer`.
- Grillas de cards con el mismo largo de contenido; si una tiene mucho más texto, no es una card, es `Prose`.

### 6. Tablas

Antes de diseñar una tabla hay que saber qué va a hacer la persona con ella: comparar, encontrar un dato, actuar sobre una fila. Eso define qué columna va primero y qué se destaca.

**En este sistema (`Table`):**
- Texto alineado a la izquierda y números a la derecha, en cifras tabulares.
- La primera columna identifica la fila y queda fija al hacer scroll horizontal en mobile.
- Más de 10 filas: sumar búsqueda o `FilterChips` arriba. Si hay que ordenar, el encabezado lo indica con texto, no solo con una flecha.
- Si cada celda necesita un párrafo, no es una tabla: son `Card`.

### 7. Modales (`Dialog`)

Un modal interrumpe. Antes de usarlo, la pregunta es si de verdad hace falta frenar a la persona.

**Usalo para:** confirmar algo crítico o irreversible (borrar respuestas, descartar un borrador), pedir 1 a 4 datos rápidos, o una decisión que bloquea el flujo.
**No lo uses para:** contenido largo con scroll, formularios de más de 4 o 5 campos, decisiones que pueden esperar o información de solo lectura (eso va en la página, en un `Callout` o en un `Toast`).
**Siempre:** título con la pregunta, botón con el verbo exacto, se cierra con Escape y devuelve el foco.

### 8. Tooltips: por qué no hay

Un tooltip muchas veces tapa un problema de diseño en vez de resolverlo: si algo necesita explicación, la explicación tiene que estar a la vista. Además, en touch no hay hover y no pueden tener links adentro.

**En este sistema** no hay componente Tooltip a propósito. En su lugar: texto de ayuda visible (`hint` en `Field`, `Reflection` y `Select`), `aria-label` y `title` en `IconButton`, o una línea de `caption` debajo.

### 9. Botones deshabilitados

Un botón deshabilitado le dice a la persona que falta algo, pero no qué. Muchas veces la deja trabada, con poco contraste y sin poder llegar con el teclado para entender por qué.

**En este sistema:**
- El botón de enviar no se deshabilita para obligar a completar: se deja activo y, al tocarlo, cada campo con problema muestra su `error` con la solución ("Ingresá solo números").
- Nunca se muestra un botón deshabilitado ni algo que parezca un botón y no se pueda tocar (política de las dos webs, 2026-11-28). Si una acción está en curso, el botón cambia su texto ("Preparando el PDF…") e ignora los clics de más, sin apagarse; si está fuera de rango (`Pager` en la primera página), el botón no se muestra.
- Para acciones destructivas, la doble confirmación es un `Dialog`, no un botón gris.

### 10. Estados vacíos (`EmptyState`)

Un estado vacío aparece en cuatro casos y cada uno se escribe distinto:

| Caso | Qué decir | Ejemplo |
|---|---|---|
| Primer uso | Qué va a aparecer acá y cómo empezar | "Todavía no hay notas. Guardá ideas para tenerlas a mano." · "Agregar nota" |
| Sin resultados | Que no hay coincidencias y cómo ampliar la búsqueda | "No hay frases con ese tema." · "Ver todas" |
| Todo hecho | Que se completó, sin festejo exagerado | "Terminaste el ritual de esta semana." |
| Error | Qué pasó y qué hacer | "No se pudieron cargar tus respuestas." · "Volver a intentar" |

Siempre: qué pasa, por qué y cuál es la acción para seguir.

### 11. Mostrar antes que describir

Cuando una idea se cuenta solo con palabras, cada persona se imagina una versión distinta. Para cambios grandes conviene llegar con algo que se pueda ver y tocar; para ajustes chicos, un mockup alcanza.

**En este sistema:** las propuestas y los relevamientos para clientes llevan un prototipo o un `Canvas` con el flujo, no solo texto. Lo que se genera con IA se trabaja hasta que deja de parecer genérico, y se vuelve a pasar por el sistema (tokens, componentes y escritura).

### 12. Lo que un design system no puede documentar

Un archivo de tokens y reglas le da contexto a una IA, pero diseñar no es solo seguir reglas: el criterio, el porqué de cada decisión y lo que se aprendió de las personas no entran en una lista de valores.

**En este sistema:** cada regla importante dice su porqué (está en el prompt de "Exportar prompt" y en cada componente), y las decisiones nuevas se registran en un `.md` con contexto: qué se decidió, por qué y qué se descartó.

### Antes de publicar

- ¿Cada función usa siempre el mismo componente?
- ¿Hay un solo título protagonista por vista?
- ¿Espacios e interlineados caen en múltiplos de 4?
- ¿Las cards que abren algo no tienen otros botones adentro?
- ¿Las tablas alinean números a la derecha y tienen la primera columna fija?
- ¿Cada `Dialog` frena algo que de verdad lo necesita?
- ¿Ningún botón deshabilitado?
- ¿Cada lista o vista tiene su estado vacío escrito?
