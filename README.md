# Fate's Hand — Harrow Randomizer

App web (PWA) sencilla para sacar una carta al azar de las 54 cartas del Mazo
Harrow. Datos e imágenes obtenidos de [Easy Harrow
Reference](https://mindsouplabs.github.io/harrowreference/index.html)
(6 categorías × 9 cartas).

Al tocar **"Sacar carta"**, la app elige una carta al azar siempre de las 54
disponibles (nunca repite la misma dos veces seguidas, pero nunca se "gastan":
cualquier carta puede volver a salir), la baraja con una animación pausada y
la voltea en 3D mostrando la imagen, el nombre, el alineamiento y el
significado.

No requiere backend ni build: es HTML/CSS/JS puro y funciona offline una vez
cargada (Service Worker + manifest de PWA), así que se puede "instalar" en el
móvil como un icono más, sin necesidad de generar un `.apk`.

## Probar en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000 en el navegador
```

## Instalar en el móvil (recomendado)

Para poder abrirlo desde el móvil hace falta que esté servido por https en
algún sitio (los navegadores no permiten instalar una PWA desde
`file://`). Como este repo es público, la forma más rápida y gratuita es
**GitHub Pages**:

1. En GitHub → Settings → Pages → Source: "Deploy from a branch".
2. Branch: `main`, carpeta `/ (root)` → Save.
3. Espera 1-2 minutos y abre `https://ismaalonsob.github.io/fates-hand/` desde Chrome/Safari en el móvil.

Alternativa igual de válida: subir la carpeta tal cual a
[vercel.com](https://vercel.com/new) (importando este repo) o arrastrarla a
[app.netlify.com/drop](https://app.netlify.com/drop).

Una vez abierta la URL en el móvil:

- **Android (Chrome):** menú ⋮ → "Añadir a pantalla de inicio" / "Instalar app".
- **iPhone (Safari):** botón compartir → "Añadir a pantalla de inicio".

Quedará como un icono normal, a pantalla completa, y funcionará sin conexión
después de la primera carga.

## ¿Y el APK?

Se optó por una PWA instalable en vez de un `.apk` nativo porque el resultado
es el mismo (icono en el móvil, pantalla completa, offline) sin depender de
Android SDK/Gradle para compilar. Si en algún momento se quiere empaquetar
como APK real, esta misma carpeta se puede envolver con
[Capacitor](https://capacitorjs.com/) o [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap)
sin tocar el código.

## Estructura

- `index.html` / `style.css` / `app.js` — la app.
- `data.js` — las 54 cartas (nombre, alineamiento, significado, categoría, imagen), extraídas de Easy Harrow Reference.
- `images/` — imágenes de las cartas (redimensionadas/comprimidas para que la app pese poco).
- `manifest.json` / `sw.js` / `icons/` — soporte de PWA instalable + offline.
