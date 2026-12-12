# Reflection

Escribir en el cuaderno: la pregunta es protagonista (estilo `prompt`, 17/28 peso 500), el textarea crece con lo que escribís y se guarda solo, con el estado debajo ("Guardando…", "Guardado").

- El consumidor provee: `question`, opcional `eyebrow` ("Capítulo 03"), `hint`, y `storageKey` (ver "Guardado" en el README del kit: `<artifact>:<sección>:<id>`). Sin `storageKey` funciona controlado con `value` + `onChange`.
- Guarda 600ms después de dejar de escribir; si el navegador no deja guardar, lo dice en `danger`.
- `paper` la convierte en la hoja de cuaderno del portfolio ("Sobre mí"): papel blanco con renglones celestes cada 1.65rem, como `NotebookSheet` y margen rosa. Para escritura personal larga (diario, cartas, "Tu cuaderno"); en preguntas rápidas, la versión simple.
- Para datos cortos (un monto, un nombre) usar `Field`, no Reflection.
