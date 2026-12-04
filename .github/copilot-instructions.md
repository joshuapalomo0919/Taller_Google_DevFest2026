# Instrucciones del proyecto: Resumen DevFest Bogotá 2026

> Archivo para `.github/copilot-instructions.md`. Copilot lo lee en cada chat, así que no hace falta repetir este contexto en los prompts.

## 1. Qué estamos construyendo

Sitio web de **una sola página** (secciones ancladas, sin router) con contenido interactivo que resume nuestra experiencia en el **DevFest Bogotá 2026** (GDG Bogotá, Universidad de La Sabana, Chía, sábado 28 de noviembre de 2026). Asistimos a 4 sesiones sobre buen uso de la IA.

- Autores: **Omar Rosario** y **Joshua Palomo**.
- Idioma de la interfaz y del contenido: **español (Colombia)**.
- Debe verse bien y funcionar en **cualquier dispositivo y tamaño de pantalla** (desde 320 px hasta pantallas ultra anchas).

## 2. Stack y límites

- Vite + React + TypeScript en modo estricto. Componentes funcionales y hooks.
- Solo **CSS propio**: variables CSS, Grid, Flexbox. Sin Tailwind ni librerías de UI.
- No instalar dependencias nuevas salvo que se pida. No usar `react-router`: la navegación es scroll entre secciones por `id`.
- Linter: oxlint (`.oxlintrc.json`). Cada paso debe terminar con `npm run build` sin errores.
- Trabaja **un paso a la vez** y no modifiques archivos que el paso no menciona.

## 3. Estructura de carpetas

Se respetan los nombres que ya existen en el proyecto (incluida la carpeta `contex`).

```
public/
  images/
    conferencias/   conferencia1.jpg, conferencia1-2.jpg, conferencia2.jpg ...
    galeria/        galeria1.jpg, galeria2.jpg ...
src/
  components/
    InicioGoogle.tsx      (+ .css)  sección Inicio (hero)
    Navbar.tsx            (+ .css)  menú fijo + acordeón de tema
    AcordeonTema.tsx      (+ .css)  acordeón claro / oscuro / automático
    Conferencias.tsx      (+ .css)  sección + ConferenciaItem
    Carrusel.tsx          (+ .css)  carrusel reutilizable con autoplay
    BotonesScroll.tsx     (+ .css)  botones flotantes de navegación
    Galeria.tsx           (+ .css)
    Glosario.tsx          (+ .css)
    Conclusion.tsx        (+ .css)
    Footer.tsx            (+ .css)
  contex/
    googlecontext.tsx     tema + sección activa + función irA(id)
  data/
    evento.ts             datos del evento, menú, portada, conclusión, galería
    conferencias.ts       las 4 conferencias
    glosario.ts           términos del glosario
  hooks/
    useScrollSpy.ts       detecta la sección visible
  App.tsx   App.css   index.css   main.tsx
```

**Regla de contenido:** los componentes nunca llevan textos escritos a mano. Todo sale de `src/data/*`. Si falta un dato, se agrega al archivo de datos.

## 4. Secciones y menú (orden exacto)

| Menú | id de sección | Componente | Contenido |
|---|---|---|---|
| Inicio | `inicio` | `InicioGoogle` | Titular, bajada, datos del evento (fecha, hora, lugar, organiza), dos botones |
| Conferencias | `conferencias` | `Conferencias` | Las 4 conferencias en orden, cada una con carrusel de imágenes |
| Galería | `galeria` | `Galeria` | Fotos propias del evento |
| Glosario | `glosario` | `Glosario` | Mínimo 10 términos (hay 18 en datos) con buscador y filtro por conferencia |
| Conclusión | `conclusion` | `Conclusion` | Texto de cierre, aprendizajes y espacio para un video de YouTube |

Después va el `Footer`. El menú se genera desde `menu` en `data/evento.ts`.

## 5. Comportamiento

**Navegación**
- Clic en el menú: scroll suave hasta la sección (`scrollIntoView`), con `scroll-margin-top: var(--nav-h)` para que el menú fijo no tape el título.
- El scroll normal con rueda o dedo siempre funciona. **No** usar scroll-snap obligatorio ni secuestrar el scroll.
- `useScrollSpy` (IntersectionObserver) marca en el menú la sección visible.
- `BotonesScroll`: botones flotantes (esquina inferior derecha) para "sección anterior", "sección siguiente" y "volver arriba". En la sección Conferencias hay además un índice con píldoras 1 a 4 para saltar a cada conferencia.
- En móvil el menú es una hamburguesa que se cierra al elegir una opción o al pulsar `Esc`.

**Carrusel** (`Carrusel.tsx`, reutilizable)
- Props: `imagenes: { src: string; alt: string }[]`, `intervalo` (por defecto 5000 ms).
- Cambia solo (transición de fundido). Se pausa con hover, foco, toque, pestaña oculta y cuando el carrusel no está en pantalla.
- Controles: flechas, puntos indicadores y deslizamiento táctil. Con una sola imagen no hay autoplay ni controles.
- Si una imagen no carga (`onError`), muestra un marcador con degradado y el texto "Imagen pendiente: nombre-del-archivo.jpg". Así el espacio queda listo para reemplazar por las fotos reales.
- `aspect-ratio: 16 / 9`, `object-fit: cover`, `loading="lazy"`.

**Tema claro / oscuro**
- Se cambia desde un **acordeón** en el menú ("Apariencia") con tres opciones: Claro, Oscuro, Automático (sigue el sistema).
- Guarda la preferencia en `localStorage` (`devfest-theme`) y la aplica con `data-theme` en `<html>`.
- El cambio de color es suave (`transition` de 300 a 400 ms en color, fondo y borde).
- Accesible: `button` con `aria-expanded` y `aria-controls`, opciones como `radio` reales.

**Galería**
- Cuadrícula responsive de fotos (`galeria1.jpg`, `galeria2.jpg`...), con visor ampliado al hacer clic (cerrar con `Esc`, flechas del teclado para moverse). Mismo marcador de imagen pendiente.

**Glosario**
- Buscador por texto y filtro por conferencia. Cada término muestra en qué conferencia se vio.

**Conclusión**
- Bloque de video 16:9 con `<iframe>` de YouTube (`youtube-nocookie.com`) cuando `conclusion.videoUrl` tiene valor. Si está vacío, un marcador "El video llegará pronto".

**Footer**
- Texto exacto: **Omar Rosario y Joshua Palomo · DevFest 2026 Google**, y todo el texto es un enlace a `evento.urlOficial` con `target="_blank"` y `rel="noopener noreferrer"`.
- Debajo, en letra pequeña: proyecto personal, no es un sitio oficial de Google ni de GDG.

## 6. Sistema de diseño

**Dirección:** inspirado en Google. El momento memorable es el **arcoíris de Gemini** (halo del hero, borde del carrusel activo y subrayado del enlace activo del menú). Todo lo demás se mantiene sobrio para que esos detalles destaquen. No poner degradados de adorno en cada tarjeta.

**Tokens de color** (definir en `index.css`)

```css
:root {
  --google-blue: #4285F4;
  --google-red: #EA4335;
  --google-yellow: #FBBC04;
  --google-green: #34A853;
  --gemini-purple: #9B72CB;
  --gemini-rose: #D96570;
  --gemini-gradient: linear-gradient(90deg,
    #4285F4, #9B72CB, #D96570, #FBBC04, #34A853, #4285F4); /* termina en el color inicial: loop sin saltos */
  --nav-h: 64px;
  --radius-s: 8px; --radius-m: 16px; --radius-l: 28px;
  --font-titulo: 'Outfit', system-ui, sans-serif;
  --font-cuerpo: 'Figtree', system-ui, sans-serif;
}
:root, [data-theme='light'] {
  --bg: #F8FAFD; --surface: #FFFFFF; --surface-2: #F0F4F9;
  --text: #1F1F1F; --text-muted: #5F6368; --border: #DADCE0; --link: #1A73E8;
}
[data-theme='dark'] {
  --bg: #131314; --surface: #1E1F20; --surface-2: #282A2C;
  --text: #E3E3E3; --text-muted: #A8ABB0; --border: #3C4043; --link: #8AB4F8;
}
```

- El amarillo `#FBBC04` **no** se usa como color de texto sobre fondo claro (no hay contraste). Solo como fondo, barra o detalle, con texto oscuro encima.
- Color por conferencia: 1 azul, 2 rojo, 3 amarillo, 4 verde (campo `color` en datos). Se usa en el número, la barra lateral y los chips.

**Efectos**
- Arcoíris animado: `background-size: 300% 100%` con `@keyframes` que desplaza la posición, ciclo lento (12 a 16 s), siempre suave.
- Halo del hero: 2 o 3 `radial-gradient` desenfocados con los colores de Google que cambian despacio de posición y tono.
- Borde con brillo giratorio: `conic-gradient` con `@property --angulo` (con respaldo de degradado estático si el navegador no lo soporta).
- Prohibido: animar cada sección al entrar, sombras gris genérico en todas las tarjetas, etiquetas en MAYÚSCULAS sostenidas, flechas "→" en cada botón.

**Tipografía** (Google Fonts, cargar con `display=swap`)
- Titulares: **Outfit** (600 y 700). Cuerpo: **Figtree** (400, 500 y 600).
- Escala fluida con `clamp()`. Líneas de texto de máximo 70 caracteres (`max-width: 65ch`).

**Layout**
- Contenedor central de máximo 1200 px con `padding-inline: clamp(1rem, 4vw, 3rem)`.
- Conferencias: en escritorio, imagen y texto lado a lado alternando izquierda y derecha; en móvil, imagen arriba y texto abajo.
- El número de cada conferencia (1 a 4) sí se muestra, porque es una secuencia real del día.

## 7. Responsive (obligatorio)

- Mobile-first. Probar a 320, 375, 768, 1024, 1440 y 1920 px.
- Cero scroll horizontal. Usar `min-width: 0` en hijos de grid y flex, `overflow-wrap: anywhere` en textos largos.
- Unidades relativas (`rem`, `%`, `clamp`, `dvh`). Cuadrículas con `repeat(auto-fit, minmax(min(100%, 260px), 1fr))`.
- Áreas táctiles de al menos 44 × 44 px. Respetar `env(safe-area-inset-*)` en el menú y en los botones flotantes.
- `<meta name="viewport" content="width=device-width, initial-scale=1">` en `index.html`.

## 8. Accesibilidad

- HTML semántico: `header`, `nav`, `main`, `section` con `aria-labelledby`, `footer`.
- Foco visible en todo elemento interactivo. Navegación completa con teclado.
- Contraste mínimo AA en ambos temas.
- `@media (prefers-reduced-motion: reduce)`: desactivar autoplay, animaciones del arcoíris y scroll suave.
- Todas las imágenes con `alt` descriptivo (vienen de los datos).

## 9. Convenciones de código

- TypeScript sin `any`. Tipos e interfaces exportados desde los archivos de `data/`.
- Nombres de componentes en PascalCase; nombres de datos y textos de UI en español.
- Un archivo `.css` por componente, con clases prefijadas por el componente (`.carrusel__punto`). Evitar selectores que se pisen entre sí.
- Comentarios breves en español solo donde la lógica no sea obvia.
- Si oxlint se queja de exportar el Provider y el hook desde el mismo archivo, mover el hook a `useGoogle.ts`.
- Al terminar cada paso: lista de archivos creados o modificados y confirmación de que `npm run build` pasa.
