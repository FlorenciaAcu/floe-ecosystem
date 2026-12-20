# AppShell

El Panel de herramienta de las aplicaciones de trabajo: barra lateral con la marca y las secciones, y un área principal con fichas.

- **Barra (`.fe-side`):** la tecla FA y el nombre en minúscula con el punto magenta ("proyectos."). Grupos en mayúscula chica (`.fe-group`) y elementos con su cantidad a la derecha (`.fe-item`); el activo lleva `.on`, con fondo magenta suave.
- **Área principal (`.fe-main`):** título, una bajada de una línea y la acción principal ("+ Agregar proyecto"). Debajo, la grilla de fichas.
- **Ficha (`.fe-ficha`):** tipo y estado arriba como texto chico, título, una línea y las acciones separadas por una línea fina. Los estados van como texto, nunca como botón ni chip.
- **En pantallas chicas** la barra pasa arriba del contenido.
- **No:** íconos de colores por sección, tablas densas, botones deshabilitados.
