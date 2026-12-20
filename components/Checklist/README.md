# Checklist

Una lista de tareas o hábitos para marcar: rituales, pasos de un proceso, pendientes. Checkbox de 20px con acento `accent`, filas de 44px separadas por `line`; lo hecho queda tachado en `ink-muted`.

- El consumidor provee: `items` (`{id, label, description?}`), `value` + `onChange` (o `defaultValue`) y `showCount` para mostrar "3 de 7 hechas". Persistir el estado es responsabilidad del artifact.
- Para ajustes que aplican al instante usar `Toggle`; para elegir entre opciones, `FilterChips`.
