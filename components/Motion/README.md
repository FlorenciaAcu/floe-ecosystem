# Motion

El movimiento de todo el ecosistema, en tres tipos y una transición: lo que se mueve tiene que explicar algo. Curva expo-out `cubic-bezier(.16,1,.3,1)` en todo.

- **Respuesta:** confirma lo que hace la persona. 150ms al tocar (el botón se achica a 0.96), 250ms en hover y cambios de estado (el OpenCue se llena de `accent-fill`).
- **Entrada:** ordena la lectura cuando algo aparece. Sube 20px y aparece en unos 500ms, una sola vez, con 0.05–0.1s entre elementos de una lista (`fe-reveal`).
- **Transición entre secciones:** atada al scroll con CSS (`animation-timeline: view()`). Al entrar, el contenido sube 48px, crece de 0.97 a 1 y aparece en los primeros 360px; al salir por arriba se desvanece hasta 0.2 y sube 32px en los últimos 240px (`fe-section-in` / `fe-section-out`). No la llevan los heros ni Servicios de la consultora. Donde hay algo `position: fixed` adentro, solo cambia la opacidad.
- **Escena:** cuenta algo que con texto cuesta (un proceso, una herramienta en uso). Corre en bucle y se pausa al pasar el mouse o con el teclado (ver `ToolScene`).
- **Qué se anima:** solo posición, escala y opacidad. El texto real nunca vive solo dentro de una animación.
- **Reducir movimiento:** todo queda quieto en su estado final (clase `fe-motion` en el contenedor o la media query propia). En navegadores sin soporte para animaciones atadas al scroll (Firefox anterior a la versión 159), la sección se ve quieta.
- **Herramientas:** CSS primero; Motion (React) en el portfolio; Lottie solo para uno o dos momentos especiales. El criterio completo está en Herramientas.
