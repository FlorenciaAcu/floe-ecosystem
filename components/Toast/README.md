# Toast

Confirmación breve de algo que ya pasó: "Guardado", "Copiado", "Frase agregada a favoritas". Fondo `ink`, texto `surface`, abajo al centro; se va solo a los 2.4 segundos y se anuncia a lectores de pantalla.

- El consumidor provee: `open`, `onClose` (para cerrarlo al terminar el tiempo), `children` (una frase corta, en pasado) y opcional `duration`.
- Uno a la vez. Nunca para errores que hay que resolver: eso es `Callout` danger.
- El autoguardado de `Reflection` ya muestra su estado; no sumar un Toast por cada tecla.
