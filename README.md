# Lorena Kim · Portfolio

Portafolio personal con temática espacial: cielo animado, constelaciones que se dibujan solas y pestañas para Home, My story, Experience, Awards y Projects.

Es un sitio **estático**: HTML, CSS y JavaScript puros, sin frameworks ni build. Solo necesitas un navegador.

## Estructura

```
portfolio/
├── index.html            Estructura de todas las pestañas
├── css/styles.css        Todos los estilos (colores en :root, arriba del todo)
├── js/data.js            TU CONTENIDO: stack, proyectos, experiencia, educación y premios
├── js/main.js            Lógica: constelaciones, cielo, pestañas, animaciones
└── assets/img/
    ├── me.jpg            Tu foto de la sección About
    └── projects/         Aquí van las fotos de tus proyectos
```

## Correrlo en local

### Con un comando (recomendado)
Necesitas [Bun](https://bun.sh) o [Node.js](https://nodejs.org). La primera vez, instala las dependencias; después, levanta el servidor:

```bash
# Con Bun
bun install
bun run dev

# o con npm
npm install
npm run dev
```

Se abre <http://localhost:3000> y la página se recarga sola cada vez que guardas un archivo.

### Opción 1: doble clic
Abre `index.html` en tu navegador. Funciona tal cual.

### Opción 2: servidor local (recomendado mientras editas)
En una terminal dentro de la carpeta `portfolio`:

```bash
# Con Python (Windows)
py -m http.server 8000

# o con Node.js
npx serve .
```

Luego abre <http://localhost:8000> (con `npx serve`, la dirección que te muestre).

### Opción 3: VS Code + Live Server
1. Instala la extensión **Live Server** (de Ritwick Dey).
2. Clic derecho en `index.html` → **Open with Live Server**.
3. La página se recarga sola cada vez que guardas un cambio.

## Cómo editar el contenido

Casi todo lo que querrás cambiar está en **`js/data.js`**:

- `stack` y `stack2`: las dos franjas de tecnologías. Cada una es `["Nombre", "clase-devicon"]`. Los íconos están en <https://devicon.dev>; deja la clase vacía `""` para usar una estrellita.
- `P`: los proyectos. Cada uno tiene `id`, `y` (año), `name`, `cn` (constelación), `ev` (evento), `role`, `res` (resultado), `tags`, `sum` (resumen), `what` (The mission), `why` (Why I built it), `how` (lista) y `links`.
- `tl` y `edu`: la pestaña Experience.
- `aw`: la pestaña Awards. El último valor (`1` o `0`) resalta la tarjeta en dorado.

Los textos de la página principal y de **My story** están directamente en `index.html`.

### Agregar fotos a un proyecto
1. Copia las imágenes a `assets/img/projects/` (por ejemplo `fleet-1.jpg`).
2. En `js/data.js`, dentro del proyecto, agrega:
   ```js
   photos:[["assets/img/projects/fleet-1.jpg","Pitching in Cusco"],["assets/img/projects/fleet-2.jpg","Our team"]],
   ```
3. Usa JPG o WebP de unos 1200 px de ancho para que cargue rápido.

### Constelaciones disponibles
`chick, girl, utp, shield, coin, medal, code, sat, heart, robot, mount, trophy, cap, rocket, wave, sun, inf, belt`

Se definen en `js/main.js`, en el objeto `S`. Cada una es una lista de líneas con puntos `[x, y]`, dentro de un lienzo de 100 × 100 (o el tamaño que indique `vb`).

## Pendientes
- [ ] Reescribir con tus palabras los textos marcados como "Draft" (My story y "Why I built it" de cada proyecto) y borrar esas notitas.
- [ ] Agregar el enlace al repositorio de cada proyecto (`links`).
- [ ] Agregar fotos a las galerías.
- [ ] Publicarlo (GitHub Pages, Netlify o Vercel: se sube la carpeta tal cual).
