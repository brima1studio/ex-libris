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
- **Sincronización en la nube (Firebase + Google Cloud, plan gratuito):** iniciá sesión con tu cuenta de Google en un clic mediante **Firebase Authentication** para sincronizar en tiempo real tus libros y ajustes en **Cloud Firestore** (`ex-libris-db`), protegido por reglas estrictas por usuario (`firestore.rules`).
- **Respaldo y portabilidad en Excel (`.xlsx`):** exportá e importá tu catálogo localmente en **Excel (`.xlsx`)**, **JSON** o **CSV** sin dependencias externas, y guardá o actualizá automáticamente una copia Excel (`.xlsx`) dentro de una carpeta propia en tu **Google Drive**.

---

## Uso rápido

### En línea
Abrí directamente [https://brima1studio.github.io/ex-libris/](https://brima1studio.github.io/ex-libris/) desde cualquier navegador moderno y tocá **Conectar Google** para guardar y sincronizar tu catálogo personal.

### En local
No requiere compilación ni instalación de dependencias:

```bash
git clone https://github.com/brima1studio/ex-libris.git
cd ex-libris
# Levantá un servidor estático local en localhost (requerido por Firebase Auth):
python3 -m http.server 8080
```

Luego visitá `http://localhost:8080` (usá `localhost`, no `127.0.0.1`).

---

## Publicar tu propia copia con tu proyecto Firebase

1. Hacé un **Fork** de este repositorio y activá **Settings → Pages** (rama `main`, carpeta `/`).
2. Creá un proyecto gratuito (plan Spark, sin facturación) en [Firebase Console](https://console.firebase.google.com/?utm_source=antigravity), habilitá **Authentication → Google** (autorizando tu dominio `<tu-usuario>.github.io`) y creá una base de datos **Cloud Firestore**.
3. Actualizá [`firebase-applet-config.json`](firebase-applet-config.json) con la configuración de tu Web App y publicá las reglas de seguridad de [`firestore.rules`](firestore.rules).

---

## Contribuir

¡Las contribuciones son bienvenidas! Revisá [CONTRIBUTING.md](CONTRIBUTING.md) para ver cómo proponer mejoras, reportar errores o enviar un Pull Request.

---

## Licencia

Este proyecto se distribuye bajo la [Licencia MIT](LICENSE).
