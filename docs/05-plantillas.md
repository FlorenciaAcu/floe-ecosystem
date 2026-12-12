# Plantillas

Las bases de las que parte cada entrega, para que todos los clientes reciban la misma calidad. Cada plantilla dice qué secciones lleva, en qué orden y con qué componentes. Si una sección no aplica, se omite; nunca se inventa una estructura alternativa.

| Plantilla | Para qué | Estado |
|---|---|---|
| Propuesta comercial | Presentarle a un cliente o lead los alcances posibles, el método, los tiempos y las condiciones | En uso (Origine Relocation) |
| Plan de trabajo | Acordar con un cliente qué se hace, cuándo y quién hace qué | Diseñada en Figma; se pasa a página web |
| Benchmarking | Comparar productos o referencias con los mismos criterios | Estructura base, a validar |
| Caso de estudio | Contar un proyecto en el portfolio | En uso (florenciaux.com) |
| Ficha de caso | Presentar un proyecto en la consultora | En uso (florenciaacuna.com) |
| Atlas o catálogo | Ordenar fuentes o recursos con un criterio para elegir | En uso (Motion Library) |
| Mesa de seguimiento | Seguir oportunidades con estado y notas | En uso (Radar de oportunidades) |
| Panel de herramienta | Una aplicación de trabajo con vistas, fichas y estados | En uso (Radar e Ideas) |

## Propuesta comercial

Se manda un link a una página publicada, no un PDF. Referencia: [Origine Relocation](https://florenciaacu.github.io/propuesta-origine/propuestas/origine-relocation/) (repo `FlorenciaAcu/propuesta-origine`).

### Estructura

| # | Sección | Qué cuenta | Cómo se ve |
|---|---|---|---|
| 01 | Objetivos del proyecto | Qué ofrece el cliente y qué tiene que lograr el producto | Objetivos numerados con ícono, cada uno en una caja gris con línea magenta arriba |
| 02 | Recorrido | Cómo llega una persona hasta el contacto (por ejemplo "De la búsqueda al contacto") | Nodos conectados en una fila |
| 03 | Comparativa de propuestas | Los alcances posibles lado a lado (por ejemplo Básica, Intermedia e Integral) y una recomendación con fundamento | Tabla con checks magenta que se llenan al pasar el mouse por la fila |
| 04 | Detalle de la estructura | Páginas y funciones de cada alcance | Tablas chicas y notas |
| 05 | Metodología | Definición, Diseño UX/UI, Desarrollo, Pruebas y publicación | Pasos en línea de tiempo |
| 06 | Cronogramas | Semanas por alcance y por etapa | Línea de tiempo por semanas con barras redondeadas |
| 07 | Revisiones y acompañamiento | Rondas de revisión y soporte posterior | Cajas grises |
| 08 | Tecnología e infraestructura | Plataforma, planes, qué se configura y qué se contrata aparte | Logo de la plataforma en círculo, tabla de planes, listas de incluido y externo |
| 09 | Condiciones comerciales | Forma de pago, mantenimiento opcional y adicionales | Barra de pagos en dos tramos (magenta y negro), cifra grande y notas |
| 10 | Experiencia y forma de trabajar | Experiencia, conocimiento del sector y colaboración con la agencia, si la hay | Cifras grandes con etiqueta y referencias con flecha |
| — | Pie | Correo, WhatsApp y portfolio | Header y pie oscuros con el isologo |

### Elementos

| Elemento | Cómo es | También sirve para |
|---|---|---|
| Hoja | Blanca, sobre fondo #ececef, con una línea superior en degradado magenta → cian | Planes de trabajo, benchmarkings, relevamientos |
| Etiqueta de bloque | 12px, mayúsculas, espaciado amplio, en `accent` | Todo bloque con título corto |
| Ícono en caja | 40px, esquinas de 12px, fondo magenta al 8 % e ícono Lucide en `accent` | Objetivos, listas destacadas |
| Caja gris | Fondo #f7f7f8 para agrupar dentro de la hoja | Cualquier agrupación |
| Check incluido | Círculo de 22px en magenta suave; se llena al pasar el mouse por la fila | Comparativas y benchmarkings |
| Línea de tiempo por semanas | Escala de semanas y una barra por etapa | Cronogramas y planes de trabajo |
| Barra de pagos | Dos tramos proporcionales a cada hito | Solo propuestas |
| Barra de progreso de lectura | 2px en degradado magenta → cian, atada al scroll | Cualquier documento largo |
| Selector ES / EN | Píldora con borde y enlaces reales; recuerda el idioma elegido | Todo documento bilingüe |

La propuesta de Origine se hizo antes de la grilla de 8 y la escala v2 (esquinas de 6px, títulos en peso 300). La próxima usa los valores actuales: esquinas de 8 y títulos en peso 500.

### Cómo se publica

- **Next.js con exportación estática** y TypeScript, publicada en GitHub Pages con cada push a `main`. También puede ir a Vercel.
- **Textos y valores comerciales separados:** un archivo con los importes, plazos y condiciones aprobados, y otro con los textos en español e inglés. Los importes se insertan desde los datos, nunca se escriben a mano en el texto.
- **Si un valor aprobado cambia sin autorización, la publicación falla**, así nunca se manda una cifra equivocada.
- **No se indexa** (`noindex` y `robots.txt`), pero GitHub Pages es público: cualquiera con el link puede abrirla y no admite contraseña.
- **Bilingüe:** español en la ruta principal e inglés bajo `/en/`; el selector conserva la sección en la que está quien lee.

### Reglas

- Los importes aparecen solo en una propuesta, dirigida a un cliente. Nunca en las webs.
- Una cotización anterior no es una tarifa: cada propuesta parte de los objetivos y el alcance de ese cliente.
- Las opciones de alcance muestran sus diferencias y una recomendación con fundamento.
- Diseño y desarrollo se distinguen; si hay una agencia, se acredita la colaboración.

## Plan de trabajo

El mismo formato y los mismos elementos que la propuesta, sin la parte comercial. Hoy está diseñado en Figma y se manda en PDF; el próximo paso es publicarlo como página.

1. Objetivos del proyecto.
2. Alcance: qué entra y qué no.
3. Metodología por etapas.
4. Cronograma por semanas.
5. Entregables por etapa.
6. Revisiones y validaciones: cuándo y con quién.
7. Quién hace qué: lo que aporta el cliente y lo que hace Florencia.
8. Próximos pasos.

## Benchmarking

Estructura base para validar con el próximo benchmarking real:

1. **Objetivo:** qué decisión tiene que ayudar a tomar.
2. **Qué se compara:** productos o referencias elegidos y por qué.
3. **Criterios:** los mismos para todos, definidos antes de mirar.
4. **Comparativa:** `Table` con un producto por columna y un criterio por fila, con los mismos checks que la propuesta.
5. **Hallazgos:** qué hace bien cada uno, sin criticar (en referencias, solo lo que se toma).
6. **Qué tomamos:** las ideas que pasan al proyecto, sin copiar.

## Caso de estudio (portfolio)

Siempre lo mismo y en el mismo orden: Qué es → El desafío → Cómo trabajé → Cómo se conecta → Decisiones de diseño → Qué aprendí. Datos rápidos (Rol, Industria, Estado) como lista de líneas finas; exactamente dos imágenes (después de "Cómo trabajé" y antes de "Qué aprendí"); sin pies de foto ni sección "Resultado".

## Ficha de caso (consultora)

Nombre, etiquetas (servicio e industria), una o dos capturas, "Sobre el proyecto" en sustantivos, "Sobre el cliente" y los botones "Ver caso de estudio" y "Ver sitio". Sin datos repetidos.

## Atlas o catálogo

Portada con eyebrow y datos rápidos → En esta página → Contexto (qué problema ordena y la idea en una oración) → Cómo se conecta (familias numeradas) → Catálogo (fichas con "cuándo usarlo", filtros, búsqueda y guardar) → Cuándo usar qué → Recorrido. Ejemplo: Motion Library (Atlas de motion).

## Mesa de seguimiento

Cómo leer la mesa (la regla antes de la lista) → filtros y búsqueda → filas numeradas con tipo, título, contexto, fecha y encaje → ficha de detalle con datos, chequeo de vigencia, lectura propia, estado y nota → exportar a Markdown. Ejemplo: Radar de oportunidades.

## Panel de herramienta

La estructura de las aplicaciones de trabajo de la familia. Radar e Ideas la comparten, y cualquier herramienta nueva (propia o para un cliente) parte de acá.

1. **Barra lateral clara:** la tecla FA y el nombre del producto en minúscula con el punto en magenta ("radar.", "ideas."); el perfil; grupos con título en mayúsculas chicas y vistas con ícono Lucide y contador. La vista activa va en magenta sobre fondo magenta suave. Al pie, la exportación ("Exportar mis ideas").
2. **Encabezado:** el estado de sincronización o de guardado a la derecha, con su hora, y los accesos a productos hermanos ("Radar de Grok").
3. **Título de vista:** grande en Space Grotesk, con una bajada que dice para qué sirve la vista, y el botón primario "+ Agregar…" con el total de registros.
4. **Filtros:** búsqueda primero, después los selectores propios de la vista y un botón para restablecer.
5. **Fichas en grilla de dos columnas:** contexto arriba (organización o categoría, fecha o prioridad), título, una línea de estado, una nota corta y las acciones abajo (íconos para decidir rápido y un botón para abrir).
6. **Estado vacío con salida:** qué pasó ("Sin resultados") y dos acciones para seguir.

Reglas: cada vista dice en una oración para qué sirve; las acciones destructivas (descartar) van con ícono y nunca se deshabilitan; todo estado se exporta.
