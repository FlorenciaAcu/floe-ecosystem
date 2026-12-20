# Dialog

Confirmar algo que no se puede deshacer: borrar respuestas, resetear el cuaderno. Usa el `<dialog>` nativo: atrapa el foco, se cierra con Escape y oscurece el fondo.

- El consumidor provee: `open`, `onClose`, `title` (la pregunta, con el objeto: "¿Borrar todas tus respuestas?"), `children` (qué se pierde, en una oración) y `actions`: `Button` secondary "Cancelar" y `Button` danger con el verbo exacto ("Borrar respuestas").
- Solo para acciones destructivas o que interrumpen. Nunca para informar: eso es `Toast` o `Callout`.
- No va para contenido largo, formularios de más de 4 o 5 campos, decisiones que pueden esperar ni información de solo lectura. Para pedir 1 a 4 datos rápidos sí sirve.
