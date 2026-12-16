# Atajo Rápido

Extensión para Chrome que inserta textos guardados (códigos de diagnóstico, números de historia clínica, frases de uso frecuente) en cualquier campo de texto mediante un atajo de teclado.

Desarrollada por el Dr. Emilio Alvarado.

<p align="center"><img src="docs/panel.png" alt="Panel de configuración de atajos" width="360"></p>

**[Descargar la última versión (atajo-rapido.zip)](https://github.com/DominoMed/atajo-rapido/releases/latest/download/atajo-rapido.zip)**

Compatible con macOS y Windows, en Chrome y navegadores basados en Chromium (Edge, Opera, Brave).

## Contenido

- [Instalación](#instalación)
- [Permisos necesarios](#permisos-necesarios)
- [Uso](#uso)
- [Cambiar un atajo](#cambiar-un-atajo)
- [Solución de problemas](#solución-de-problemas)
- [Publicar una versión](#publicar-una-versión)

## Instalación

1. Descargue `atajo-rapido.zip` y descomprímalo. En macOS, haga doble clic; en Windows, clic derecho y **Extraer todo**. Obtendrá una carpeta `atajo-rapido` que contiene el archivo `manifest.json`.

   Guarde la carpeta en una ubicación permanente, por ejemplo *Documentos*. El navegador la usa directamente: si se mueve, renombra o elimina, la extensión deja de funcionar.

2. En Chrome, abra el menú **⋮ → Extensiones → Administrar extensiones**, o escriba `chrome://extensions` en la barra de direcciones.

   <img src="docs/paso1.png" alt="Menú de Chrome: Extensiones, Administrar extensiones" width="600">

3. Active **Modo de desarrollador**, en la esquina superior derecha.

   <img src="docs/paso2.png" alt="Interruptor Modo de desarrollador" width="600">

4. Haga clic en **Cargar extensión sin empaquetar**.

   <img src="docs/paso3.png" alt="Botón Cargar extensión sin empaquetar" width="600">

5. Seleccione la carpeta `atajo-rapido` (la que contiene `manifest.json`) y haga clic en **Seleccionar**.

   <img src="docs/paso4.png" alt="Selección de la carpeta de la extensión" width="600">

6. Al terminar se abre una página de bienvenida con los pasos finales. Para tener el icono siempre visible, fíjelo desde el menú de extensiones junto a la barra de direcciones.

## Permisos necesarios

En la página de extensiones, haga clic en **Detalles** dentro de *Atajo Rápido* y active:

| Opción | Para qué sirve |
|---|---|
| Permitir en modo incógnito / Permitir en ventanas privadas | Usar los atajos en ventanas privadas |
| Permitir el acceso a los resultados de la página de búsqueda (Opera y otros) | Usar los atajos en Google y otros buscadores |

> [!IMPORTANT]
> Si estas opciones están desactivadas, los atajos no funcionan en esas páginas.

## Uso

1. Abra cualquier página web y haga clic en el icono de la extensión. Se muestra el panel **Atajos de códigos**, que puede moverse arrastrando su encabezado.
2. Escriba un texto en cada fila. Los cambios se guardan automáticamente.
3. Sitúe el cursor en un campo de texto de cualquier página y pulse el atajo correspondiente.

| Atajo | Uso |
|---|---|
| `Shift+1` a `Shift+0` | Diez atajos predeterminados |
| `Control+Option+1`, `Control+Option+2`… (macOS) | Atajos añadidos con **+ Añadir atajo** |
| `Alt+Shift+1`, `Alt+Shift+2`… (Windows) | Atajos añadidos con **+ Añadir atajo** |

El botón **×** de cada fila la elimina. Los atajos solo actúan dentro de campos de texto y en filas con contenido; el resto del navegador funciona con normalidad.

## Cambiar un atajo

1. En el panel, haga clic en el botón del atajo. Su texto cambia a **Pulsa teclas…**

   <img src="docs/capturar.png" alt="Panel esperando la nueva combinación" width="360">

2. Pulse la nueva combinación. Se guarda de inmediato. **Esc** cancela.

Para evitar conflictos, el panel no acepta:

- Combinaciones con **Cmd** (macOS) o **Ctrl** (Windows), reservadas por el navegador.
- Las teclas de función **F1–F12**.
- Atajos del sistema, como `Control+flechas` en macOS o `Alt+D` y `Alt+F` en Windows.
- Teclas sin modificador (**Shift**, **Alt/Option** o **Control**).
- Combinaciones ya asignadas a otra fila.

## Solución de problemas

**«Falta el archivo de manifiesto o no se puede leer».** La carpeta seleccionada no contiene `manifest.json`. Suele ocurrir cuando el zip se descomprime dentro de otra carpeta con el mismo nombre (`atajo-rapido/atajo-rapido`). Seleccione la carpeta interior. A partir de la versión 2.5.0 el zip ya no genera esta estructura.

**El icono muestra «!» y el panel no se abre.** El navegador no permite extensiones en esa página (nueva pestaña, `chrome://` o tienda de extensiones). Abra una página web convencional.

**Los atajos no funcionan en Google o en ventanas privadas.** Active las opciones de [Permisos necesarios](#permisos-necesarios).

**La extensión dejó de responder.** En `chrome://extensions`, haga clic en el botón de recarga de la extensión.

**Actualizar a una versión nueva.** Descargue el zip, reemplace el contenido de la carpeta `atajo-rapido` y recargue la extensión en `chrome://extensions`. Los textos guardados se conservan.

## Publicar una versión

1. Actualice `"version"` en `manifest.json`, por ejemplo a `2.6.0`.
2. Confirme los cambios y publique la etiqueta:

   ```bash
   git add -A && git commit -m "Versión 2.6.0" && git push
   git tag v2.6.0 && git push origin v2.6.0
   ```

El flujo `.github/workflows/release.yml` genera `atajo-rapido.zip` y publica el release. La etiqueta debe coincidir con la versión de `manifest.json`.
