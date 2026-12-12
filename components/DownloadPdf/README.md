# DownloadPdf

**Todo artifact tiene "Descargar PDF".** Arma un A4 del contenido, siempre en el tema Claro, con los acordeones abiertos y sin la navegación, y lo ofrece con la capacidad `downloads` de la página publicada (la descarga pide confirmación). Mientras se prepara, el botón dice "Preparando el PDF…" sin apagarse.

- El artifact tiene que: cargar `html2pdf.js` desde cdnjs (`https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js`), declarar `downloads` al publicar y marcar con `data-pdf-root` lo que entra al PDF (por defecto, el `<main>`).
- El consumidor provee: `filename` ("Naciste rico - cuaderno"), opcional `target` (selector), `onBefore` / `onAfter` (para mostrar todas las secciones si la página muestra una sola a la vez) y `variant`.
- Clases para el PDF: `fa-no-pdf` oculta algo en el PDF, `fa-pdf-only` lo muestra solo ahí (portada con fecha de exportación), `fa-pdf-break` empieza página nueva. Cards, citas, planes y filas de tabla no se cortan entre páginas.
- Va en la topbar (`IconButton` con ícono de descarga) o al pie de "Tu cuaderno", al lado de "Exportar mis respuestas" (.md).
- También está como función: `FlorenciaUX.downloadPdf({ filename })`.
