# FilterChips

Filtros rápidos sobre una lista: servicios, estados, tipos. Son **chips con forma de píldora**: `radius-pill`, borde `line-strong`, texto `label` en `ink-muted`, 36px de alto. Al pasar el mouse, fondo `surface-sunken`; el elegido (`aria-pressed="true"`) con fondo `accent-soft`, texto y borde `accent`.

- El consumidor provee: `options` (`{id, label}`), `value` + `onChange` (o `defaultValue`), `multiple` si se pueden combinar, y `label` para lectores de pantalla.
- Selección única por defecto, con una opción "Todos" primero. Si escala a muchos ítems (por ejemplo, unos 20 casos), los filtros siguen siendo los mismos: cada ítem solo necesita su etiqueta (`Badge`).
- Un chip con esta forma siempre filtra. Las etiquetas que solo informan son `Badge`, para que nada parezca un botón que no responde.
- Para cambiar de vista usar `Tabs`, no chips.
