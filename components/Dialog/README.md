# Dialog

Confirmar algo que no se puede deshacer: borrar respuestas, resetear el cuaderno. Usa el `<dialog>` nativo: atrapa el foco, se cierra con Escape y oscurece el fondo.

- El consumidor provee: `open`, `onClose`, `title` (la pregunta, con el objeto: "¿Borrar todas tus respuestas?"), `children` (qué se pierde, en una oración) y `actions`: `Button` secondary "Cancelar" y `Button` danger con el verbo exacto ("Borrar respuestas").
- Solo para acciones destructivas o que interrumpen. Nunca para informar: eso es `Toast` o `Callout`.
- No va para contenido largo, formularios de más de 4 o 5 campos, decisiones que pueden esperar ni información de solo lectura. Para pedir 1 a 4 datos rápidos sí sirve.

## Anatomía

| # | Parte | Va | Cómo es |
|---|---|---|---|
| 1 | Fondo | Siempre | Oscurece la página detrás del diálogo |
| 2 | Contenedor | Siempre | El `<dialog>` nativo, de 440px de ancho como máximo. Fondo `surface-raised`, borde `line`, `radius-lg`, sombra `shadow-raised`, padding `space-8` |
| 3 | Título | Siempre | La pregunta, con el objeto. `h2` en Space Grotesk 20px, peso 500; nombra al diálogo para lectores de pantalla |
| 4 | Cuerpo | Siempre | Qué se pierde, en una oración, en `ink-muted` |
| 5 | Acciones | Siempre | Fila alineada a la derecha, `space-3` entre botones y `space-6` arriba: `Button` secondary para cancelar y `Button` danger con el verbo exacto |
