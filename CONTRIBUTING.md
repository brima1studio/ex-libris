# Contribuir a Ex Libris

¡Gracias por tu interés en mejorar **Ex Libris**! Este es un proyecto open-source bajo licencia MIT y cualquier aporte es bienvenido.

## Cómo colaborar

1. **Reportar errores o sugerir funciones:** abrí un *Issue* describiendo el comportamiento esperado, los pasos para reproducirlo (si es un error) y el navegador utilizado.
2. **Enviar mejoras de código:**
   - Hacé un *Fork* del repositorio y creá una rama descriptiva (`git checkout -b fix/mi-mejora` o `feat/nueva-plantilla`).
   - Probá los cambios abriendo `index.html` mediante un servidor estático local (`python3 -m http.server 8080`).
   - Verificá que la vista en escritorio, móvil y la impresión A4 sigan funcionando correctamente.
   - Abrí un *Pull Request* explicando el cambio realizado.

## Principios del proyecto

- **Cero dependencias de compilación:** la aplicación se mantiene en HTML, CSS y JavaScript estándar para que cualquiera pueda abrirla o alojarla en GitHub Pages sin pasos de build.
- **Privacidad primero:** los datos pertenecen al usuario (almacenamiento local y exportaciones abiertas JSON/CSV).
- **Accesibilidad e impresión:** cuidar contraste, navegación por teclado y dimensiones físicas exactas de las etiquetas imprimibles.
