# Ex Libris — Catálogo de Biblioteca Personal

[![Licencia: MIT](https://img.shields.io/badge/Licencia-MIT-264639.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Demo-GitHub%20Pages-a44a3f.svg)](https://brima1studio.github.io/ex-libris/)

Aplicación web **open-source**, autocontenida y sin servidor para organizar tu biblioteca personal, gestionar datos bibliográficos completos y generar etiquetas imprimibles con código QR, código de barras y tejuelos de lomo.

👉 **Probalo en vivo:** https://brima1studio.github.io/ex-libris/

---

## Características principales

- **Catálogo bibliográfico completo:** registrá título, autor/a, ISBN (con búsqueda automática de metadatos), editorial, lugar, año, edición, páginas, idioma, colección, código interno y notas (ubicación, estado, préstamos o dedicatorias).
- **Etiquetas imprimibles listas para usar:**
  - **Ex Libris + QR** (`8,2 × 4,2 cm`) para guarda interior.
  - **Código de barras Code 128** (`8,2 × 4,4 cm`).
  - **Tejuelo de lomo con QR** (`3,6 × 5,2 cm`).
- **Impresión individual y en lote (A4):** descargá cada etiqueta en **SVG** o **PNG** en alta resolución, o imprimí hojas A4 completas con múltiples copias y selección personalizada.
- **Búsqueda y vistas flexibles:** búsqueda instantánea (atajo `/`), filtros por colección e idioma, ordenamiento por múltiples criterios y cambio entre vista de **tarjetas** y **tabla**.
- **Fichas y citas APA:** copiá la ficha completa o la referencia bibliográfica en formato APA con un clic.
- **Privacidad y portabilidad:** tus datos se guardan localmente en el navegador (`localStorage`) y podés exportar/importar copias de seguridad en **JSON** o **CSV** (compatible con Excel y Google Sheets).
- **Sincronización opcional con Google Drive / Google Sheets:** conectá una hoja de cálculo propia directamente desde el navegador usando Google Identity Services (OAuth 2.0 en el cliente, sin servidor ni secretos).

---

## Uso rápido

### En línea
Abrí directamente [https://brima1studio.github.io/ex-libris/](https://brima1studio.github.io/ex-libris/) desde cualquier navegador moderno.

### En local
No requiere compilación ni instalación de dependencias:

```bash
git clone https://github.com/brima1studio/ex-libris.git
cd ex-libris
# Abrí index.html en tu navegador o levantá un servidor estático local:
python3 -m http.server 8080
```

Luego visitá `http://localhost:8080`.

---

## Publicar tu propia copia en GitHub Pages

1. Hacé un **Fork** de este repositorio en tu cuenta de GitHub.
2. En tu fork, entrá en **Settings → Pages**.
3. En **Source**, elegí **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guardá los cambios y en unos instantes tu copia estará disponible en `https://<tu-usuario>.github.io/ex-libris/`.

---

## Configuración opcional de Google Drive / Google Sheets

Para habilitar la sincronización con tu propia hoja de cálculo desde GitHub Pages:

1. Creá un proyecto en [Google Cloud Console](https://console.cloud.google.com/) y habilitá **Google Sheets API** y **Google Drive API**.
2. En **APIs y servicios → Credenciales**, creá un **ID de cliente de OAuth** de tipo **Aplicación web**.
3. Agregá tu origen autorizado (por ejemplo `https://brima1studio.github.io` o `http://localhost:8080`).
4. Abrí el botón **Google Drive** dentro de Ex Libris, pegá tu Client ID público (`*.apps.googleusercontent.com`) y tocá **Guardar**.

> Nunca ingreses un *client secret*: la autenticación funciona íntegramente en el navegador con permisos mínimos (`spreadsheets` y `drive.file`).

---

## Contribuir

¡Las contribuciones son bienvenidas! Revisá [CONTRIBUTING.md](CONTRIBUTING.md) para ver cómo proponer mejoras, reportar errores o enviar un Pull Request.

---

## Licencia

Este proyecto se distribuye bajo la [Licencia MIT](LICENSE).
