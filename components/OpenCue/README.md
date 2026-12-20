# OpenCue

La señal de "esto se abre", compartida con florenciaux.com: círculo de 40px con flecha diagonal, siempre visible (en touch no hay hover). Al pasar el mouse o con foco, se llena de `accent-fill` y la flecha pasa a `on-accent`. La flecha nunca se mueve.

- Card ya lo incluye solo cuando recibe `href` u `onClick`. Para una fila propia, poné `<OpenCue/>` arriba a la derecha y la clase `fa-open` en el elemento clickeable.
- Va en todo lo que abre otra vista, otro artifact o un link; nunca en algo que no navega.
- No: flechas sueltas, "Ver más →" como texto adentro de una card que ya es link.
