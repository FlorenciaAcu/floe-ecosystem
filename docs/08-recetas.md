# Recetas

Prompts listos para pedirle a una IA una pieza completa del sistema. Cada receta trae el objetivo, la estructura de su plantilla, los componentes, las reglas propias de esa pieza y los casos límite que hay que resolver. Las reglas generales no se repiten: la IA las lee del DESIGN.md.

## Cómo usar una receta

1. Copiá la receta completa.
2. Reemplazá lo que está entre corchetes. Si un dato no lo tenés, borrá la línea: la IA no lo tiene que inventar.
3. Pegala en Claude, Figma Make o Lovable. Si la IA no puede abrir links, adjuntá también el DESIGN.md (pestaña "Exportar prompt").
4. Revisá la pieza con la lista "Antes de entregar" de cada receta.

Para ajustar algo que ya existe, en lugar de crearlo, está "Alinear algo que ya existe" en la sección 9 del DESIGN.md.

## Propuesta comercial

Para presentarle a un cliente los alcances posibles, el método, los tiempos y las condiciones.

```
Leé primero el sistema Floe Ecosystem: https://raw.githubusercontent.com/FlorenciaAcu/floe-ecosystem/main/DESIGN.md
Sus reglas se cumplen siempre. Si necesitás algo que el sistema no tiene, frená y preguntame.

Objetivo: una propuesta comercial publicada como página para [cliente], de [sector].
El cliente necesita [qué tiene que lograr el producto].

Estructura (plantilla "Propuesta comercial", en este orden):
01 Objetivos del proyecto · 02 Recorrido (cómo llega una persona hasta el contacto) ·
03 Comparativa de propuestas con una recomendación fundamentada · 04 Detalle de la estructura ·
05 Metodología · 06 Cronogramas · 07 Revisiones y acompañamiento ·
08 Tecnología e infraestructura · 09 Condiciones comerciales · 10 Experiencia y forma de trabajar · Pie con contacto.

Alcances a comparar: [nombre y contenido de cada uno].
Recomendación: [cuál y por qué].

Reglas de esta pieza:
- Escribí en tercera persona sobre el cliente.
- Los importes, plazos y condiciones salen de un archivo de datos aparte. No los escribas en el texto.
  Si no te los di, dejá el lugar marcado y avisame.
- Distinguí diseño de desarrollo. Si hay una agencia, acreditá la colaboración.
- No inventes métricas, clientes, testimonios ni resultados.
- Componentes: Table para la comparativa, Timeline para los cronogramas, Steps (row) para la metodología,
  Stat solo para cifras con fuente, DownloadPdf al final.

Casos límite:
- Un solo alcance: sin comparativa; la sección 03 pasa a ser "La propuesta".
- Sin agencia: se omite esa parte de la sección 10.
- Página con noindex: es pública para quien tenga el link, pero no se indexa.

Entregable: la página, el archivo de datos comerciales y la lista de lo que quedó marcado para completar.
```

**Antes de entregar:** ningún importe escrito a mano en el texto · la recomendación dice por qué · el PDF sale en A4 con el tema claro.

## Plan de trabajo

Para acordar con un cliente qué se hace, cuándo y quién hace qué. Mismo formato que la propuesta, sin la parte comercial.

```
Leé primero el sistema Floe Ecosystem: https://raw.githubusercontent.com/FlorenciaAcu/floe-ecosystem/main/DESIGN.md
Sus reglas se cumplen siempre. Si necesitás algo que el sistema no tiene, frená y preguntame.

Objetivo: el plan de trabajo de [proyecto] para [cliente], como página con el formato de la propuesta comercial.

Estructura (plantilla "Plan de trabajo", en este orden):
1 Objetivos del proyecto · 2 Alcance: qué entra y qué no · 3 Metodología por etapas ·
4 Cronograma por semanas · 5 Entregables por etapa · 6 Revisiones y validaciones: cuándo y con quién ·
7 Quién hace qué: lo que aporta el cliente y lo que hace Florencia · 8 Próximos pasos.

Datos: etapas [nombres], semanas [cantidad por etapa], entregables [por etapa], revisiones [cuándo y con quién].

Reglas de esta pieza:
- Sin importes ni condiciones de pago: eso va en la propuesta.
- "Qué no entra" se escribe tan claro como "qué entra".
- Componentes: Timeline con una barra por etapa para el cronograma, Table para entregables,
  ActionPlan para próximos pasos, DownloadPdf al final.

Casos límite:
- Una etapa sin fecha cerrada: va en el cronograma con el texto "A definir", nunca con una fecha supuesta.
- El cliente no aporta nada en una etapa: la fila queda vacía, sin texto de relleno.

Entregable: la página y la lista de datos que faltaron.
```

**Antes de entregar:** cada entregable tiene su etapa · cada revisión tiene fecha y responsable · nada de lo que no entra aparece como incluido en otra sección.

## Benchmarking

Para comparar productos o referencias con los mismos criterios y decidir qué se toma.

```
Leé primero el sistema Floe Ecosystem: https://raw.githubusercontent.com/FlorenciaAcu/floe-ecosystem/main/DESIGN.md
Sus reglas se cumplen siempre. Si necesitás algo que el sistema no tiene, frená y preguntame.

Objetivo: un benchmarking que ayude a decidir [qué decisión].

Estructura (plantilla "Benchmarking", en este orden):
1 Objetivo · 2 Qué se compara y por qué · 3 Criterios, definidos antes de mirar ·
4 Comparativa · 5 Hallazgos · 6 Qué tomamos.

Productos o referencias: [lista con link].
Criterios: [lista].

Reglas de esta pieza:
- Los mismos criterios para todos.
- En los hallazgos se dice qué hace bien cada uno. No se critica a nadie.
- "Qué tomamos" son ideas para el proyecto, no partes para copiar.
- Si un dato no lo pudiste verificar en la fuente, decilo en la celda; no lo completes.
- Componentes: Table con un producto por columna y un criterio por fila (hasta 5 columnas; si son más, dividila),
  Callout para la idea principal, Checklist para "Qué tomamos", DownloadPdf al final.

Casos límite:
- Un sitio que no se puede abrir o pide cuenta: se anota así, sin suponer lo que hay adentro.
- Más de 5 productos: una tabla por grupo, con los mismos criterios.

Entregable: la página y la lista de fuentes con la fecha en que se revisó cada una.
```

**Antes de entregar:** ningún criterio se agregó después de mirar · cada hallazgo tiene su fuente · no hay adjetivos sobre otras personas.

## Caso de estudio (portfolio)

Para contar un proyecto en florenciaux.com. La receta arma el contenido; el portfolio tiene su propia implementación.

```
Leé primero el sistema Floe Ecosystem: https://raw.githubusercontent.com/FlorenciaAcu/floe-ecosystem/main/DESIGN.md
Sus reglas se cumplen siempre, en especial las de escritura.

Objetivo: el contenido del caso de [proyecto] para el portfolio, en Markdown, sección por sección.

Estructura (siempre la misma y en este orden):
Qué es · El desafío · Cómo trabajé · Cómo se conecta · Decisiones de diseño · Qué aprendí.
Datos rápidos: Rol, Industria, Estado.

Material: [notas del proyecto, entregables, capturas].

Reglas de esta pieza:
- Primera persona y pasado ("Diseñé", "Construí"); plural si fue de equipo.
- "Cómo se conecta" son pasos unidos: qué lleva a qué.
- Cada decisión de diseño dice el problema, qué se hizo y qué valor dio.
  Si una decisión solo vuelve a describir el diagrama, no va.
- Exactamente dos imágenes: una después de "Cómo trabajé" y otra antes de "Qué aprendí", sin pie de foto.
  El texto alternativo se escribe mirando la imagen, con la forma "Qué es: qué se ve".
- Sin sección "Resultado", sin métricas que no estén documentadas y sin "San Juan" como ubicación de Florencia.

Casos límite:
- Falta un dato rápido: se omite la fila, no se completa.
- No hay material para una sección: se marca "Por completar" y se avisa; no se inventa.

Entregable: el caso en Markdown y la lista de lo que quedó por completar.
```

**Antes de entregar:** las seis secciones en orden · ninguna cifra sin fuente · oraciones de hasta 25 palabras.

## Panel de herramienta

Para una aplicación de trabajo con vistas, fichas y estados, propia o para un cliente.

```
Leé primero el sistema Floe Ecosystem: https://raw.githubusercontent.com/FlorenciaAcu/floe-ecosystem/main/DESIGN.md
Sus reglas se cumplen siempre. Si necesitás algo que el sistema no tiene, frená y preguntame.

Objetivo: [nombre en minúscula, con punto], un panel para [quién] que sirve para [qué].

Estructura (plantilla "Panel de herramienta", con el componente AppShell como base):
1 Barra lateral clara: la tecla FA, el nombre, el perfil y las vistas agrupadas, con ícono Lucide;
  al pie, "Exportar a Markdown" · 2 Encabezado con el estado de guardado y su hora ·
3 Título de la vista con una bajada que dice para qué sirve, y el botón primario para agregar ·
4 Filtros: búsqueda primero, después los selectores de la vista y un botón para restablecer ·
5 Fichas en grilla de dos columnas · 6 Estado vacío con salida.

Vistas: [nombre y para qué sirve cada una].
Cada ficha muestra: [campos].
Estados posibles: [lista].

Reglas de esta pieza:
- Voseo en todos los textos.
- Se guarda en localStorage, dentro de try/catch, con claves [pieza]:[sección]:[id] que nunca cambian.
  La página tiene que funcionar aunque lo guardado vuelva vacío.
- Las acciones destructivas van con ícono y piden confirmación con Dialog. Ningún botón se deshabilita.
- Todo lo que se registra se puede exportar a Markdown.

Casos límite:
- Primera visita, sin datos: EmptyState con qué pasa y cómo empezar.
- Filtros sin resultados: EmptyState con dos salidas (restablecer filtros, agregar).
- localStorage bloqueado: el panel funciona y avisa que no va a guardar.
- Pantallas chicas: la barra pasa arriba del contenido y las fichas, a una columna.

Entregable: el panel funcionando y la lista de claves de localStorage que usa.
```

**Antes de entregar:** cada vista dice en una oración para qué sirve · probado en 375px y en los dos temas · la exportación trae todo lo registrado.
