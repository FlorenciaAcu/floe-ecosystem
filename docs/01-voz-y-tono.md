# Voz y tono

Cómo escribe la familia Floe Ecosystem (las webs, las propuestas, los productos propios y la asistente Floe): la voz que no cambia, cómo se ajusta el tono a cada momento, las reglas de gramática y mecánica, y cómo se redacta cada componente. Se armó con dos fuentes:

1. **Investigación:** la estructura de las guías de contenido de referencia (Mailchimp, Polaris de Shopify, Carbon de IBM): principios, voz y tono, gramática y mecánica, elementos de interfaz y lista de palabras. El tono se define con las cuatro dimensiones de Nielsen Norman Group: gracioso o serio, formal o casual, respetuoso o irreverente, entusiasta o directo.
2. **Ingeniería inversa:** se analizó todo el texto real de florenciaux.com (`src/app/data` y los componentes del sitio) y de los cuadernos *Naciste rico* e *Inspired*: largo de oraciones, persona gramatical, verbos, botones, títulos, puntuación y números. Las reglas de abajo describen cómo ya escribe Florencia y corrigen lo que se desvía.

El otro sistema, Florcita Artifacts (https://claude.ai/artifact/BZUcZN4Scq3WwqHqcG4SL9), comparte la gramática y la mecánica, pero tiene otra voz.

## A quién se le habla en cada lugar

| Lugar | Cómo se le habla a quien lee | Ejemplo |
|---|---|---|
| florenciaux.com y florenciaacuna.com | **Tú** (decisión del 28/11/2026, para un público internacional) | "¿Tienes un proyecto y no sabes por dónde empezar?" · "Respondo en 24–48 hs." |
| Propuestas comerciales | En tercera persona, sobre el cliente y su proyecto; la autora en primera persona | "Origine Relocation ofrece servicios inmobiliarios…" · "Esta propuesta contempla…" |
| Floe | **Tú**, cercana y consultiva, en español neutro | "Cuéntame qué necesitas y te ayudaré a encontrar el servicio adecuado." |
| Productos de uso propio (Radar, Ideas) y notas | Voseo, como habla Florencia | "Revisá las oportunidades de esta semana" |

La voz es la misma en todos; cambia a quién se le habla.

## Principios

- **Claro antes que lindo.** Si una frase se puede decir más simple, se dice más simple.
- **El dato primero.** Lo importante va al principio de la oración, del párrafo y de la sección.
- **Concreto.** Ejemplos reales, verbos de acción, nada de abstracciones ("soluciones innovadoras", "experiencias excepcionales").
- **Honesto.** Lo que es opinión se marca y no se inventan resultados.
- **Nada de relleno.** Si una frase se puede sacar sin perder nada, se saca.

## Voz

Una diseñadora con experiencia que explica su trabajo: segura, clara y cercana sin perder profesionalismo. Cuenta qué hizo, por qué y qué aprendió, sin venderse de más.

| Es | No es |
|---|---|
| **Segura:** afirma lo que hizo, en primera persona ("Diseñé", "Construí"). | Soberbia: nada de "revolucioné" ni "lideré la transformación". |
| **Clara:** una idea por oración, palabras del oficio solo cuando hacen falta. | Técnica de más: nada de jerga sin explicar para un cliente. |
| **Concreta:** proyectos, clientes, decisiones y entregables reales. | Genérica: nada de "soluciones innovadoras" ni "experiencias de usuario excepcionales". |
| **Honesta:** solo resultados documentados; si no hay métrica, no se inventa. | Vendedora: nada de "aumenté la conversión un 300%" sin dato. |
| **Con humor puntual:** stickers y algún toque personal (gatos, tecito, pizza). | Chistosa: el humor no reemplaza el contenido ni aparece en los casos. |

## Perfil de tono (dimensiones de Nielsen Norman Group)

La voz no cambia; el tono se mueve dentro de estos rangos según el momento.

| Dimensión | Posición | Cómo se nota |
|---|---|---|
| Serio ↔ Gracioso | 2 de 5: serio con humor puntual | Los casos son serios; el humor vive en los stickers y en microcopy chicos. |
| Formal ↔ Casual | 3 de 5: semiformal | Primera persona y frases naturales, sin "che" ni coloquialismos. |
| Respetuoso ↔ Irreverente | 1 de 5: respetuoso | Nunca se critica a clientes, equipos ni a otras disciplinas. |
| Entusiasta ↔ Directo | 2 de 5: directo | Cero signos de exclamación (en todo el sitio hay 0); el entusiasmo se nota en el detalle, no en adjetivos. |

## Tono por situación

| Momento | Tono | Ejemplo |
|---|---|---|
| Portada y presentación | Seguro y breve | "Más de 5 años diseñando plataformas web, aplicaciones y MVPs junto a equipos de producto y desarrollo." |
| Caso: contexto y desafío | Claro y objetivo | "La plataforma concentraba muchas entidades, operaciones y datos." |
| Caso: cómo trabajé | Narrativo, en primera persona | "Reorganicé la información según las tareas de cada perfil." |
| Decisiones de diseño | Analítico, con la pregunta que resolvió | "¿Cómo se diseña la búsqueda para una oferta tan variada?" |
| Qué aprendí | Reflexivo y sin moraleja | "Entender el negocio antes de dibujar cambió el orden de todo el proyecto." |
| Propuesta o relevamiento para un cliente | Profesional y concreto | "Relevé 12 pantallas y encontré 3 flujos que se repiten." |
| Invitar a contactar | Cercano, sin presión | "¿Tienes un proyecto y no sabes por dónde empezar? Te puedo ayudar." |
| Confirmación | Mínimo, en pasado | "Email copiado." |
| Error | Sin culpa, con salida | "La agenda no cargó. Ábrela en otra pestaña." |

## Persona y tiempos verbales

- **Primera persona del singular, en pasado,** para el trabajo propio: "Diseñé", "Relevé", "Definí", "Construí". Es tu patrón dominante: "diseñé" aparece 15 veces en el sitio.
- **Primera persona del plural** cuando el trabajo fue de equipo, y se nombra al equipo: "Cómo lo abordamos". El sitio ya lo hace con `howCollective`.
- **Presente** para lo que hacés hoy y cómo trabajás: "En cada proyecto parto de entender el negocio".
- **Tú** para hablarle a quien lee en las webs y en Floe: "Escríbeme", "Ábrela en otra pestaña". Nunca "usted". El voseo queda para los productos de uso propio y lo personal.
- **Botones en infinitivo:** "Ver proyectos", "Agendar videollamada", "Volver al inicio".

## Lo que muestra la forma de escribir (ingeniería inversa)

Sobre 135 textos del sitio:

| Rasgo | Lo que hay | Regla que sale |
|---|---|---|
| Largo de oración | Mediana de 22 palabras; el 10% más largo pasa las 40 | Hasta 25 palabras. Las de más de 30 se parten en dos. |
| Persona | "Diseñé" ×15, "Trabajé" ×5, "Construí" ×3 | Primera persona en pasado para el trabajo; "tú" al hablarle a quien lee. |
| Signos de exclamación | 0 | Se mantiene en 0. |
| Emojis | 0 | Se mantiene en 0. |
| Títulos | "Cómo trabajé", "Qué aprendí", "Cómo se conecta" | Patrón "Cómo/Qué + verbo", sin signos. |
| Botones | "Ver proyectos", "Agendar videollamada", "Volver al inicio" | Infinitivo + objeto. |
| Texto alternativo | "Portal del paciente de CEMICO: turnos, resultados y accesos rápidos" | Patrón "Qué es: qué se ve". |
| Períodos | "Junio 2022 – Marzo 2025", "Abril 2025 – Actualidad" | Raya corta espaciada; "Actualidad". |

**Lo que se desvía y conviene corregir:**
- "Descubrir más" y "Probar acá" son genéricos: mejor "Ver el prototipo" o "Probar la demo".
- "Aceptar" y "Rechazar" (cookies) no dicen qué aceptás: mejor "Aceptar cookies" y "Rechazar cookies".
- Algunas oraciones de los casos pasan las 40 palabras: se parten donde haya dos ideas.

## Gramática y mecánica

**Mayúsculas**
- Sentence case en todo: títulos, botones, tabs, rótulos, ítems de menú. "Cómo trabajé", no "Cómo Trabajé".
- MAYÚSCULAS solo las aplica el estilo `overline` (eyebrows); en el texto se escriben normal.
- Meses y días en minúscula en texto corrido ("14 de octubre"); con mayúscula solo al empezar un ítem ("Abril 2025 – Actualidad").
- Nombres de productos, clientes y libros como se escriben oficialmente: CEMICO, YPF, Figma, *Inspired*.

**Números, fechas y unidades**
- Cifras siempre (3 capítulos, 9 pasos), salvo al empezar una oración.
- Miles con punto y decimales con coma: 12.480 · 3,5.
- Porcentaje pegado al número: 70%, 10% (se mantiene así en todo el sistema).
- Moneda con código antes: USD 12.480 · ARS 450.000. En texto corrido "dólares" y "pesos" en minúscula.
- Fechas en datos: 14/10/2026. En texto: 14 de octubre de 2026. Períodos: "Junio 2022 – Marzo 2025" con raya corta espaciada; lo vigente es "Actualidad".
- Horas: 10:30 · duraciones: 2 h 30 min · 15 min.

**Puntuación**
- Signos de apertura siempre: ¿…? ¡…!
- Sin signos de exclamación en la interfaz.
- Dos puntos para "concepto: explicación" (es el patrón más usado: "Deseo: qué querés, concreto"). Después de los dos puntos, minúscula.
- Raya larga (—) solo en títulos compuestos ("Florencia Acuña — Product Designer"); dentro de párrafos, coma o dos puntos.
- Comillas tipográficas “ ” para citas y nombres de piezas (Compartir “Tu próximo proyecto”); comillas simples ‘ ’ dentro de otras comillas.
- Sin punto final en títulos, botones, labels, badges, ítems de menú ni celdas de una palabra. Con punto en oraciones completas, descripciones y mensajes.
- Sin puntos suspensivos salvo en estados de carga ("Cargando la agenda…", con el carácter …).

**Palabras de otros idiomas**
- Términos del oficio en inglés cuando son el estándar: Product Designer, discovery, roadmap, MVP, design system, outcome. Van en redonda, sin comillas ni cursiva.
- Siglas sin puntos y en plural invariable: UX, MVP, KPI, "los MVP".
- Títulos de libros en cursiva.

**Inclusivo**
- Sin x, @ ni e. Formas que no marcan género: "las personas", "quien lee", "el equipo", "cada paciente".

## Estructura del contenido

- **Títulos de sección con "Cómo…" o "Qué…", sin signos de pregunta:** "Cómo trabajé", "Cómo se conecta", "Qué aprendí", "Cómo trabajo y qué puedo hacer". Es la firma de los títulos de Florencia.
- **Preguntas con signos** solo en Decisiones de diseño y en preguntas reales a quien lee.
- **Párrafos de 2 a 4 oraciones.** Lo narrativo va en párrafos; las listas solo para enumeraciones reales (entregables, herramientas).
- **Un caso cuenta siempre lo mismo en el mismo orden:** Qué es → El desafío → Cómo trabajé → Cómo se conecta → Decisiones de diseño → Qué aprendí. Si falta un dato, se omite la sección; nunca se inventa una estructura alternativa.
- **Tagline de un proyecto:** una línea con la forma "Lo que diseñé, para quién": "Plataforma y sistema de diseño para Cintelink, una solución de gestión de combustible."

## Cómo se escribe cada componente

| Componente | Cómo se escribe | Bien | Mal |
|---|---|---|---|
| `Hero` | Eyebrow: cliente o sector. Título: el nombre. Bajada: lo que hiciste, una línea | "Salud" · "CEMICO" · "Productos digitales para pacientes, admisión y auditoría médica." | "¡Mi increíble proyecto con CEMICO!" |
| `CaseList` tagline | "Lo que diseñé, para quién", una línea, misma forma en todos | "MVP de un marketplace especializado para el sector agrícola en Chile." | "Un proyecto muy interesante sobre agro." |
| `SectionHeader` | "Cómo/Qué + verbo" + bajada con la función | "Cómo trabajo" · "Un proceso iterativo donde cada etapa alimenta a la siguiente." | "Mi proceso de trabajo" · "A continuación, mi proceso." |
| `ProcessSteps` | Etapa en infinitivo o sustantivo corto + qué hacés, en primera persona | "Descubrir" · "Relevamiento con stakeholders y usuarios para entender el contexto real." | "Fase 1" |
| `Decisions` | La decisión como pregunta + problema, intervención y valor | "¿Cómo se muestra el saldo?" · "Lo llevé arriba de todo porque es lo primero que se busca." | "Decisión 1: colores" |
| `MetaList` | Rol, Industria, Estado, Duración; si falta, se omite | "Rol · Product Designer" | "Para · —" |
| `Canvas` + notas | Número, título y una línea por nota | "Tótem" · "La persona se anuncia al llegar." | Notas de un párrafo |
| `Callout` | La idea en una oración | "El problema no era visual: era de arquitectura de información." | "Información importante" |
| `Button` | Infinitivo + objeto | "Ver CV", "Agendar videollamada", "Descargar PDF" | "Click acá", "Más info" |
| `Toast` | Lo que pasó, en pasado | "Email copiado" | "¡Copiado con éxito!" |
| Errores | Qué pasó + qué hacer | "La agenda no cargó. Ábrela en otra pestaña." | "Error de carga" |
| `EmptyState` | Qué falta + acción | "Todavía no hay casos en esta categoría." · "Ver todos los proyectos" | "Sin resultados" |
| `Dialog` | Pregunta con el objeto + verbo exacto | "¿Borrar este borrador?" · "Borrar borrador" | "¿Estás segura?" · "Sí" |

## Accesibilidad en la escritura

- **Texto alternativo** con el patrón "Qué es: qué se ve" (así se escribe en el portfolio): "Portal del paciente de CEMICO: turnos, resultados y accesos rápidos". Si la imagen es decorativa, `alt=""`.
- **Links y botones** que se entienden solos: "Ver caso CEMICO", no "Ver más" ni "Click acá".
- **`aria-label`** en todo `IconButton` y control sin texto visible, con el verbo: "Abrir índice", "Cambiar a tema oscuro".
- **Errores** que dicen qué pasó y qué hacer, nunca solo un código.
- **Nada que dependa solo del color:** el estado siempre con palabra ("Leído", "Pendiente").

## Que no suene genérico (ni a IA)

Quien revisa portfolios reconoce enseguida los párrafos intercambiables: los mismos adjetivos y la misma estructura en todos los casos. Un caso tiene que dejar ver cómo pensás, y eso no pasa con frases que podrían ser de cualquiera (aprendido de uiFromMars, "Cómo hablar de IA en tu portfolio").

**Evitá:** "end-to-end", "centrado en el usuario", "experiencia fluida", "seamless", "impulsar", "optimizar" sin dato, "solución integral", "potenciar", "de punta a punta".

**En su lugar, respondé:**
- ¿Qué pasaba antes? ("Cada perfil buscaba lo suyo en todas las pantallas.")
- ¿Quién más estaba en el equipo y qué decidiste vos?
- ¿Qué cambió después, y cómo lo sabés? Si no hay dato, se cuenta lo que se entregó, no un impacto supuesto.

**Cómo contar que usás IA:** no alcanza con nombrar herramientas ("Uso Claude y Figma Make"). Contá para qué la usaste en ese proyecto y qué decidiste vos: "Armé el prototipo navegable con Figma Make para validar el flujo con el cliente antes de pasar a la UI final; la arquitectura y las decisiones de contenido las definí antes, en Figma." La IA sirve para ordenar y resumir; la voz y las decisiones son tuyas, y todo texto generado se reescribe hasta que suene a vos.

## Palabras que no se usan en las webs

- **Precios, valores o rangos:** nunca en las webs; las modalidades se explican con texto. Los importes solo aparecen en una propuesta, dirigida a un cliente concreto.
- **"Casos de éxito":** promete resultados medidos; se dice "Casos".
- **La ciudad de Florencia ("San Juan, Argentina") como su ubicación:** la ata a un lugar y limita a quién le habla. Se dice que trabaja de forma remota; en experiencias propias o de trabajo remoto o híbrido, la ubicación bajo el título es "Remoto". Sí se nombra la ubicación de clientes y empresas ("Estación de servicio de GNC en San Juan, Argentina"), y los nombres propios que la contienen (Universidad Nacional de San Juan, Canal 13 San Juan). Vale para las webs, Floe, los datos estructurados y las propuestas. Decisión del 02/12/2026.
- **"Productos completos" o "programo":** se habla de soluciones (una web, un prototipo, algo más simple) y de implementar con ayuda de IA.

## Lista de palabras

| Preferí | En lugar de |
|---|---|
| proyectos (portfolio), casos (consultora) | trabajos, portfolio pieces, casos de éxito |
| caso | case study (en la interfaz) |
| relevamiento | research genérico, investigación (cuando fue relevar) |
| videollamada | call, meeting |
| cliente, equipo | partner, stakeholders (salvo en contexto técnico) |
| diseñé, construí, definí | me encargué de, estuve a cargo de |
| Product Designer | Diseñadora UX/UI (en el rol) |
| Ver el prototipo, Probar la demo | Descubrir más, Probar acá |

## Antes de publicar

- ¿Primera persona en pasado para el trabajo, plural si fue de equipo?
- ¿Títulos con el patrón "Cómo/Qué…" y sin signos?
- ¿Ninguna oración pasa las 30 palabras?
- ¿Cero exclamaciones, cero emojis, cero métricas sin fuente?
- ¿Botones en infinitivo y links que se entienden solos?
- ¿Texto alternativo con "Qué es: qué se ve"?
- ¿Ninguna sección inventada para tapar un dato que falta?
