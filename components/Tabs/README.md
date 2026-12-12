# Tabs

La navegación principal de un artifact con varias vistas. Segmented control en pill: track `surface-sunken`, tab activa `surface-raised` con `shadow-card`.

- El consumidor provee: `items` (`{id,label}`, 2 a 5, una o dos palabras), y `value` + `onChange` si controla el estado (si no, usa `defaultValue`). El contenido de cada panel lo renderiza el consumidor según el id activo.
- Accesible: `role="tablist"`, flechas izquierda/derecha para moverse.
- En mobile el track hace scroll horizontal si no entra; nunca más de 5 tabs.
