# Ex Libris — Catálogo de Biblioteca Personal

[![Licencia: MIT](https://img.shields.io/badge/Licencia-MIT-264639.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Demo-GitHub%20Pages-a44a3f.svg)](https://brima1studio.github.io/ex-libris/)

**Ex Libris** es una aplicación web abierta y autocontenida para organizar una biblioteca personal. Permite registrar libros, obtener metadatos por ISBN, buscar y filtrar el catálogo e imprimir etiquetas con QR, código de barras y tejuelos de lomo.

**[Abrir la aplicación](https://brima1studio.github.io/ex-libris/)**

## Características

- Registro bibliográfico completo: título, autoría, ISBN, editorial, lugar y año, edición, páginas, idioma, colección, código interno y notas.
- Obtención automática de metadatos de libros a partir del ISBN.
- Buscador instantáneo y filtros por colección e idioma.
- Ordenamiento por distintos campos y vistas de tarjetas o tabla.
- Fichas completas y referencias bibliográficas en formato APA.
- Etiquetas personalizadas: Ex Libris con QR, código de barras Code 128 y tejuelo de lomo con QR.
- Exportación individual en SVG o PNG de alta resolución.
- Impresión individual y hojas A4 con múltiples copias y selección personalizada.
- Almacenamiento local para usar la aplicación sin crear una cuenta.
- Sincronización opcional con Firebase y Google Sheets.
- Exportación e importación de catálogos en XLSX, JSON y CSV.

## Uso rápido

### Versión publicada

Entrá a la [demostración en GitHub Pages](https://brima1studio.github.io/ex-libris/). El navegador moderno puede almacenar el catálogo localmente sin instalación ni compilación.

### Ejecución local

No se necesitan dependencias ni pasos de build:

```bash
git clone https://github.com/brima1studio/ex-libris.git
cd ex-libris
python3 -m http.server 8080
```

Abrí `http://localhost:8080`. Usá `localhost` en lugar de `127.0.0.1` para que Firebase Authentication y las funciones del navegador funcionen correctamente.

## Datos y sincronización

Ex Libris ofrece tres formas de conservar el catálogo:

| Método | Uso principal | Requisitos |
|---|---|---|
| **Almacenamiento local** | Trabajo privado sin cuenta | Navegador moderno |
| **Firebase** | Sincronización en tiempo real entre dispositivos | Proyecto Firebase propio |
| **Google Sheets** | Copia editable y importación/exportación | Apps Script y una hoja propia |

Los formatos XLSX, JSON y CSV permiten migrar o respaldar el catálogo manualmente.

### Firebase

1. Creá un proyecto gratuito en [Firebase Console](https://console.firebase.google.com/).
2. Habilitá **Authentication → Sign-in method → Google**.
3. Agregá el dominio de tu publicación GitHub Pages a los dominios autorizados.
4. Creá una base de datos **Cloud Firestore**.
5. Copiá la configuración de tu Web App en [`firebase-applet-config.json`](firebase-applet-config.json).
6. Desplegá las reglas de [`firestore.rules`](firestore.rules) en tu proyecto.

El catálogo sincronizado se almacena en la base de datos configurada y las reglas deben mantener el acceso restringido a cada usuario.

### Google Sheets

El conector disponible en [`apps-script/Code.gs`](apps-script/Code.gs) permite enviar el catálogo a una hoja de cálculo propia:

1. Creá o abrí una hoja en Google Sheets.
2. Entrá en **Extensiones → Apps Script**.
3. Reemplazá el contenido por el de `apps-script/Code.gs` y guardalo.
4. Elegí **Implementar → Nueva implementación → Aplicación web**.
5. Configurá **Ejecutar como: Yo** y **Quién tiene acceso: Cualquier persona**.
6. Copiá la URL que termina en `/exec` y configurala en Ex Libris.

Para restringir el acceso al conector, definí un valor en `SECRET_TOKEN` dentro de `Code.gs` y utilizá la misma clave en Ex Libris.

## Publicar tu propia copia

1. Hacé un Fork del repositorio.
2. En **Settings → Pages**, seleccioná la rama `main` y la carpeta raíz (`/`).
3. Si usás Firebase, reemplazá `firebase-applet-config.json` con los datos de tu proyecto.
4. Publicá las reglas de seguridad incluidas en `firestore.rules`.

No es necesario incluir Firebase para usar Ex Libris: el modo local seguirá disponible.

## Privacidad y portabilidad

- Los datos locales pertenecen al navegador y pueden exportarse en formatos abiertos.
- Firebase y Google Sheets son integraciones opcionales configuradas por el usuario.
- Las credenciales incluidas en `firebase-applet-config.json` identifican una aplicación web de Firebase; las credenciales administrativas no deben agregarse al repositorio.
- Las reglas de Firestore son parte de la protección: no reemplazan una revisión ni una configuración segura de cada proyecto.

## Contribuir

Las contribuciones son bienvenidas. Consultá [`CONTRIBUTING.md`](CONTRIBUTING.md) antes de enviar una propuesta.

```bash
python3 -m http.server 8080
```

Verificá escritorio y móvil, creación y edición de libros, búsquedas, importación/exportación y la vista de impresión A4.

## Estructura principal

- `index.html`: interfaz, estilos y lógica de la aplicación.
- `firebase-applet-config.json`: configuración pública de Firebase del proyecto de demostración.
- `firestore.rules`: reglas de acceso a la base de datos.
- `apps-script/Code.gs`: conector para Google Sheets.
- `CONTRIBUTING.md`: pautas para colaborar.
- `LICENSE`: licencia MIT.

## Licencia

Este proyecto se distribuye bajo la [Licencia MIT](LICENSE).
