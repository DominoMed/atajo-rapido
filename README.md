# atajo-rapido

Extensión de Chrome para escribir códigos guardados (diagnósticos, historias clínicas, frases frecuentes…) con un atajo de teclado, en cualquier campo de texto de cualquier página web.

**Hecho por: Dr. Emilio Alvarado**

<p align="center"><img src="docs/panel.png" alt="Panel de atajos" width="380"></p>

## ⬇️ Descargar

**[Descargar atajo-rapido.zip](https://github.com/DominoMed/atajo-rapido/releases/latest/download/atajo-rapido.zip)** (última versión)

Funciona en Mac y Windows. La extensión detecta tu computador y muestra los atajos con los nombres de tus teclas.

## 🧩 Instalación

1. Descarga el zip de arriba y **descomprímelo** (doble clic en Mac; en Windows, clic derecho → **Extraer todo**). Se crea la carpeta `atajo-rapido` con el archivo `manifest.json` dentro. Guárdala en un lugar fijo, por ejemplo en *Documentos*: si la borras o la mueves, la extensión deja de funcionar.

2. En Chrome abre el menú **⋮** → **Extensiones** → **Administrar extensiones** (o escribe `chrome://extensions` en la barra de direcciones).

   ![Menú de Chrome: Extensiones → Administrar extensiones](docs/paso1.png)

3. Activa el **Modo de desarrollador** (arriba a la derecha).

   ![Activar Modo de desarrollador](docs/paso2.png)

4. Pulsa **Cargar extensión sin empaquetar**.

   ![Cargar extensión sin empaquetar](docs/paso3.png)

5. Elige la carpeta `atajo-rapido` que descomprimiste y pulsa **Seleccionar**. Debe ser la carpeta que tiene `manifest.json` dentro.

   ![Seleccionar la carpeta de la extensión](docs/paso4.png)

6. Se abre una página de bienvenida con los avisos importantes. Léela.
7. Fija la extensión en la barra: pulsa el icono de la pieza de puzle 🧩 junto a la barra de direcciones y luego el alfiler 📌 de **Atajos de números**.

> [!WARNING]
> **Activa los permisos de la extensión.** En la página de extensiones pulsa **Detalles** en *Atajos de números* y activa:
> - **Permitir en modo incógnito** (o *Permitir en ventanas privadas*), para usarla en ventanas privadas.
> - **Permitir el acceso a los resultados de la página de búsqueda** (aparece en Opera y otros navegadores), para usarla en Google y otros buscadores.
>
> Si no las activas, los atajos no funcionan en esas páginas.

## ⚙️ Configurar tus códigos

1. Abre cualquier página web normal (por ejemplo google.com) y haz clic en el icono de la extensión. Aparece el panel **Atajos de códigos**. Puedes moverlo arrastrando su título.
2. Escribe un código en cada fila. Se guarda solo, al instante.
3. Para usarlo, haz clic en un campo de texto de cualquier página y pulsa el atajo de esa fila: el código se escribe automáticamente.

| Atajo | Qué escribe |
|---|---|
| `Shift+1` … `Shift+0` | Los 10 códigos de fábrica |
| `Control+Option+1` … (Mac) | Atajos que añadas con **+ Añadir atajo** |
| `Alt+Shift+1` … (Windows) | Atajos que añadas con **+ Añadir atajo** |

- **+ Añadir atajo** crea una fila nueva con una combinación libre.
- **×** borra esa fila.

> Los atajos solo actúan dentro de campos de texto y solo si la fila tiene un código. En el resto de la página, Chrome funciona normal.

## ⌨️ Capturar (cambiar) un atajo

1. En el panel, pulsa el botón del atajo que quieres cambiar (por ejemplo `Shift+6`). Cambia a **Pulsa teclas…**

   <img src="docs/capturar.png" alt="Capturando un atajo nuevo" width="380">

2. Pulsa la combinación nueva, por ejemplo `Control+Q` en Mac o `Alt+Shift+Q` en Windows. Se guarda al momento.
3. Pulsa **Esc** para cancelar.

Para no chocar con Chrome, el panel rechaza (y te avisa) si eliges:

- Combinaciones con **Cmd** (Mac) o **Ctrl** (Windows), que usa Chrome.
- Las teclas **F1–F12**.
- Atajos del sistema, como `Control+flechas` en Mac o `Alt+D`/`Alt+F` en Windows.
- Una tecla sola sin **Shift**, **Alt/Option** o **Control** (bloquearía la escritura).
- Un atajo que ya tiene otra fila.

## ❓ Problemas frecuentes

- **"Falta el archivo de manifiesto o no se puede leer":** elegiste una carpeta que no tiene `manifest.json` dentro. Pasa si el zip se descomprimió dentro de otra carpeta con el mismo nombre (`atajo-rapido › atajo-rapido`). Abre las carpetas hasta ver `manifest.json` y elige **esa** carpeta. Desde la versión 2.5.0 el zip ya no crea la carpeta duplicada.
- **Los atajos no funcionan en Google o en ventanas privadas:** activa los permisos del aviso de instalación (**Detalles** → *Permitir en modo incógnito* y *Permitir el acceso a los resultados de la página de búsqueda*).
- **El panel no se abre y el icono muestra una "!" roja:** estás en una página donde Chrome no permite extensiones (`chrome://`, nueva pestaña o Chrome Web Store). Abre una página web normal.
- **Actualicé la extensión y no funciona:** en `chrome://extensions` pulsa el botón de recargar ↻ de la extensión.
- **Para actualizar a una versión nueva:** descarga el zip nuevo, reemplaza el contenido de tu carpeta `atajo-rapido` y pulsa recargar ↻ en `chrome://extensions`. Tus códigos se conservan.

## 🚀 Publicar una versión nueva (para el autor)

1. Sube el número de `"version"` en `manifest.json` (por ejemplo `2.5.0`).
2. Ejecuta:

   ```bash
   git add -A && git commit -m "Versión 2.5.0" && git push
   git tag v2.5.0 && git push origin v2.5.0
   ```

Al subir la etiqueta `v…`, GitHub arma el zip y publica el release automáticamente (ver `.github/workflows/release.yml`). El enlace de descarga de arriba siempre apunta a la última versión.
