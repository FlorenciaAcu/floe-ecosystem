# Componentes

<!-- GENERADO por scripts/build_catalog.py. No editar a mano. -->

48 componentes React salen de `bundle.js` como `window.FlorenciaUX.<Nombre>`; las props están en `index.d.ts`.
Los marcados como patrón CSS/HTML no tienen función en el bundle: se arman con las clases de `bundle.css` que muestra su `preview.html`.
Antes de usar uno, leé su README: dice qué provee quien lo usa, cuándo va y cuándo no.

## Actions

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **Button** | La acción de la pantalla. | React (`FlorenciaUX.Button`) | [README](Button/README.md) · [preview](Button/preview.html) |
| **DownloadPdf** | **Todo artifact tiene "Descargar PDF".** Arma un A4 del contenido, siempre en el tema Claro, con los acordeones abiertos y sin la navegación, y lo ofrece con la capacidad `downloads` de la página publicada (la descarga pide confirmación). | React (`FlorenciaUX.DownloadPdf`) | [README](DownloadPdf/README.md) · [preview](DownloadPdf/preview.html) |
| **IconButton** | Una acción de un solo ícono, sobre todo en la topbar y en cards. | React (`FlorenciaUX.IconButton`) | [README](IconButton/README.md) · [preview](IconButton/preview.html) |

## Content

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **ActionPlan** | Un plan del tipo "si pasa X, entonces hago Y" (intención de implementación), que es lo que hace que una idea se convierta en hábito. | React (`FlorenciaUX.ActionPlan`) | [README](ActionPlan/README.md) · [preview](ActionPlan/preview.html) |
| **Apply** | Cómo se baja una idea a tu vida. | React (`FlorenciaUX.Apply`) | [README](Apply/README.md) · [preview](Apply/preview.html) |
| **CaseList** | El archivo de casos de "Proyectos destacados". | React (`FlorenciaUX.CaseList`) | [README](CaseList/README.md) · [preview](CaseList/preview.html) |
| **Decisions** | "Decisiones de diseño" de un caso. | React (`FlorenciaUX.Decisions`) | [README](Decisions/README.md) · [preview](Decisions/preview.html) |
| **Glossary** | Los términos del libro o del tema que hace falta entender para seguir. | React (`FlorenciaUX.Glossary`) | [README](Glossary/README.md) · [preview](Glossary/preview.html) |
| **Matrix** | Una matriz 2×2 para ubicar ideas según dos ejes. | React (`FlorenciaUX.Matrix`) | [README](Matrix/README.md) · [preview](Matrix/preview.html) |
| **NotebookSheet** | La hoja de cuaderno de "Sobre mí". | React (`FlorenciaUX.NotebookSheet`) | [README](NotebookSheet/README.md) · [preview](NotebookSheet/preview.html) |
| **ProcessSteps** | "Cómo trabajo". | React (`FlorenciaUX.ProcessSteps`) | [README](ProcessSteps/README.md) · [preview](ProcessSteps/preview.html) |
| **Prose** | El contenedor de la lectura larga. | React (`FlorenciaUX.Prose`) | [README](Prose/README.md) · [preview](Prose/preview.html) |
| **Quote** | Una frase para llevarse. | React (`FlorenciaUX.Quote`) | [README](Quote/README.md) · [preview](Quote/preview.html) |
| **SelectionFrame** | El marco de selección de Figma, con 4 manijas en las esquinas. | React (`FlorenciaUX.SelectionFrame`) | [README](SelectionFrame/README.md) · [preview](SelectionFrame/preview.html) |
| **Shift** | El cambio de mirada que propone una idea. | React (`FlorenciaUX.Shift`) | [README](Shift/README.md) · [preview](Shift/preview.html) |
| **Steps** | Cualquier secuencia numerada. | React (`FlorenciaUX.Steps`) | [README](Steps/README.md) · [preview](Steps/preview.html) |
| **SystemMap** | "Cómo se conecta". | React (`FlorenciaUX.SystemMap`) | [README](SystemMap/README.md) · [preview](SystemMap/preview.html) |
| **Timeline** | Lo que pasa en orden y con fecha o etapa. | React (`FlorenciaUX.Timeline`) | [README](Timeline/README.md) · [preview](Timeline/preview.html) |

## Data

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **BarList** | Comparar cantidades sin una librería de gráficos. | React (`FlorenciaUX.BarList`) | [README](BarList/README.md) · [preview](BarList/preview.html) |
| **MetaList** | Datos rápidos clave-valor separados por hairlines, como los de los casos del portfolio. | React (`FlorenciaUX.MetaList`) | [README](MetaList/README.md) · [preview](MetaList/preview.html) |
| **Progress** | Avance hacia una meta. | React (`FlorenciaUX.Progress`) | [README](Progress/README.md) · [preview](Progress/preview.html) |
| **Stat** | Una cifra clave. | React (`FlorenciaUX.Stat`) | [README](Stat/README.md) · [preview](Stat/preview.html) |
| **Table** | Comparar varias cosas con los mismos criterios. | React (`FlorenciaUX.Table`) | [README](Table/README.md) · [preview](Table/preview.html) |

## Ecosistema

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **EcosystemMap** | Cuatro etapas en fila (Encontrar, Mostrar y orientar, Cerrar y entregar, Aprender) sobre una superficie oscura con grilla de puntos, unidas por flechas cian, y debajo el sistema como base común. | Patrón CSS/HTML | [README](EcosystemMap/README.md) · [preview](EcosystemMap/preview.html) |

## Forms

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **Checklist** | Una lista de tareas o hábitos para marcar. | React (`FlorenciaUX.Checklist`) | [README](Checklist/README.md) · [preview](Checklist/preview.html) |
| **Field** | Input con label arriba, hint o error abajo. | React (`FlorenciaUX.Field`) | [README](Field/README.md) · [preview](Field/preview.html) |
| **Reflection** | Escribir en el cuaderno. | React (`FlorenciaUX.Reflection`) | [README](Reflection/README.md) · [preview](Reflection/preview.html) |
| **Scale** | Autoevaluación de 1 a 5 (o a `max`). | React (`FlorenciaUX.Scale`) | [README](Scale/README.md) · [preview](Scale/preview.html) |
| **Select** | Elegir una opción de una lista de más de 5 (para menos, `FilterChips` o `Scale`). | React (`FlorenciaUX.Select`) | [README](Select/README.md) · [preview](Select/preview.html) |
| **Toggle** | Un ajuste on/off que aplica al instante. | React (`FlorenciaUX.Toggle`) | [README](Toggle/README.md) · [preview](Toggle/preview.html) |

## Ilustraciones

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **Sticker** | Los stickers de florenciaux.com, los mismos dibujos de `Stickers.tsx`. | React (`FlorenciaUX.Sticker`) | [README](Sticker/README.md) · [preview](Sticker/preview.html) |
| **ToolScene** | Una escena de herramientas en uso, como "Así es trabajar conmigo" en florenciaacuna.com. | Patrón CSS/HTML | [README](ToolScene/README.md) · [preview](ToolScene/preview.html) |

## Layout

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **Accordion** | Contenido largo que se lee por partes. | React (`FlorenciaUX.Accordion`) | [README](Accordion/README.md) · [preview](Accordion/preview.html) |
| **Canvas** | Una mesa de FigJam. | React (`FlorenciaUX.Canvas`) | [README](Canvas/README.md) · [preview](Canvas/preview.html) |
| **Card** | La unidad de contenido de todo artifact. | React (`FlorenciaUX.Card`) | [README](Card/README.md) · [preview](Card/preview.html) |
| **GlassPanel** | El vidrio del sitio (`.glass-panel`). | React (`FlorenciaUX.GlassPanel`) | [README](GlassPanel/README.md) · [preview](GlassPanel/preview.html) |
| **Hero** | La portada de un cuaderno o artifact largo. | React (`FlorenciaUX.Hero`) | [README](Hero/README.md) · [preview](Hero/preview.html) |
| **SectionHeader** | El encabezado de una pantalla o sección. | React (`FlorenciaUX.SectionHeader`) | [README](SectionHeader/README.md) · [preview](SectionHeader/preview.html) |

## Movimiento

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **Motion** | El movimiento de todo el ecosistema, en tres tipos y una transición. | Patrón CSS/HTML | [README](Motion/README.md) · [preview](Motion/preview.html) |
| **Splash** | La pantalla de entrada de las webs. | Patrón CSS/HTML | [README](Splash/README.md) · [preview](Splash/preview.html) |

## Navigation

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **CaseOutline** | El índice "En esta página" de los detalles, como el esquema de Google Docs con pestañas de hoja. | React (`FlorenciaUX.CaseOutline`) | [README](CaseOutline/README.md) · [preview](CaseOutline/preview.html) |
| **FilterChips** | Filtros rápidos sobre una lista. | React (`FlorenciaUX.FilterChips`) | [README](FilterChips/README.md) · [preview](FilterChips/preview.html) |
| **OpenCue** | La señal de "esto se abre", compartida con florenciaux.com. | React (`FlorenciaUX.OpenCue`) | [README](OpenCue/README.md) · [preview](OpenCue/preview.html) |
| **Pager** | Avanzar y retroceder entre secciones o pasos de un recorrido, al pie del contenido. | React (`FlorenciaUX.Pager`) | [README](Pager/README.md) · [preview](Pager/preview.html) |
| **SideNav** | La navegación de un artifact largo o de lectura (cuadernos de estudio, guías, documentación) con más de 5 secciones, o cuando las secciones tienen nombres largos. | React (`FlorenciaUX.SideNav`) | [README](SideNav/README.md) · [preview](SideNav/preview.html) |
| **SkipLink** | El primer link de la página, invisible hasta que se llega con el teclado. | React (`FlorenciaUX.SkipLink`) | [README](SkipLink/README.md) · [preview](SkipLink/preview.html) |
| **Tabs** | La navegación principal de un artifact con varias vistas. | React (`FlorenciaUX.Tabs`) | [README](Tabs/README.md) · [preview](Tabs/preview.html) |

## Productos

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **AppShell** | El Panel de herramienta que comparten Radar e Ideas. | Patrón CSS/HTML | [README](AppShell/README.md) · [preview](AppShell/preview.html) |
| **CaseCard** | La tarjeta de caso de florenciaacuna.com (`/casos/` y el home) y la ficha que se abre al tocarla. | Patrón CSS/HTML | [README](CaseCard/README.md) · [preview](CaseCard/preview.html) |
| **ContactCards** | El cierre de contacto, igual en las dos webs. | Patrón CSS/HTML | [README](ContactCards/README.md) · [preview](ContactCards/preview.html) |
| **CrossBanner** | El puente entre las dos webs. | Patrón CSS/HTML | [README](CrossBanner/README.md) · [preview](CrossBanner/preview.html) |
| **ProposalSheet** | La hoja de las propuestas comerciales y los planes de trabajo, que se publican como link web (por ejemplo, la propuesta de Origine Relocation). | Patrón CSS/HTML | [README](ProposalSheet/README.md) · [preview](ProposalSheet/preview.html) |

## Sin grupo

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **Cover** | Solo vista previa. | Patrón CSS/HTML | sin README · [preview](Cover/preview.html) |

## Status

| Componente | Qué es | Cómo se usa | Docs |
|---|---|---|---|
| **Badge** | La etiqueta del sistema. | React (`FlorenciaUX.Badge`) | [README](Badge/README.md) · [preview](Badge/preview.html) |
| **Callout** | Un mensaje que acompaña al contenido. | React (`FlorenciaUX.Callout`) | [README](Callout/README.md) · [preview](Callout/preview.html) |
| **Dialog** | Confirmar algo que no se puede deshacer. | React (`FlorenciaUX.Dialog`) | [README](Dialog/README.md) · [preview](Dialog/preview.html) |
| **EmptyState** | Lo que se ve cuando una lista o vista no tiene contenido todavía. | React (`FlorenciaUX.EmptyState`) | [README](EmptyState/README.md) · [preview](EmptyState/preview.html) |
| **Toast** | Confirmación breve de algo que ya pasó. | React (`FlorenciaUX.Toast`) | [README](Toast/README.md) · [preview](Toast/preview.html) |
