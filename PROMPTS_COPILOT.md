# Prompts para Copilot (modo Agent), en orden

## Antes de empezar (lo haces tú, una sola vez)

1. Copia `copilot-instructions.md` a `.github/copilot-instructions.md` (crea la carpeta `.github` en la raíz del proyecto).
2. Copia `evento.ts`, `conferencias.ts` y `glosario.ts` a `src/data/` (crea la carpeta `data`).
3. Crea las carpetas `public/images/conferencias` y `public/images/galeria`. Las fotos pueden llegar después: la página muestra un marcador con el nombre del archivo que falta.
4. En el chat de Copilot elige **Agent** (abajo, junto al botón `+`) y abre un chat nuevo para cada paso.
5. Ejecuta `npm run dev` en la terminal y deja la página abierta para ver cada avance.

Pega los prompts de uno en uno. No pases al siguiente hasta revisar el resultado en el navegador y confirmar que `npm run build` pasa.

---

## Paso 1: base global

```
Lee .github/copilot-instructions.md y los archivos de src/data/.

Paso 1: base global del proyecto.
- index.html: lang="es", título "DevFest Bogotá 2026 | Resumen", meta viewport, meta theme-color #4285F4, descripción corta y carga de Google Fonts (Outfit 600/700 y Figtree 400/500/600, display=swap).
- index.css: todos los tokens de la sección 6 (colores, radios, fuentes, --nav-h) para tema claro y oscuro con [data-theme], reset moderno, box-sizing, tipografía fluida con clamp(), foco visible, transiciones suaves de color/fondo/borde de 300 a 400 ms, scroll-behavior: smooth solo dentro de prefers-reduced-motion: no-preference, y la clase utilitaria .arcoiris con @keyframes en loop sin saltos (12 a 16 s).
- App.css: contenedor central (max 1200 px, padding-inline fluido), estilo base de section (padding-block fluido y scroll-margin-top: var(--nav-h)).
- Borra el contenido de ejemplo de Vite que no se use.
No crees componentes todavía. Al terminar corre npm run build y dime qué archivos tocaste.
```

## Paso 2: contexto y tema claro/oscuro con acordeón

```
Paso 2: contexto global y acordeón de tema.
- src/contex/googlecontext.tsx: GoogleProvider y hook useGoogle con: tema ('claro' | 'oscuro' | 'auto'), setTema, temaActivo (el resultado real, resolviendo 'auto' con prefers-color-scheme y escuchando cambios del sistema), seccionActiva, setSeccionActiva e irA(id: IdSeccion) que hace scroll suave a la sección y respeta prefers-reduced-motion.
- Guarda la preferencia en localStorage con la clave devfest-theme y aplica data-theme en document.documentElement.
- src/components/AcordeonTema.tsx (+ .css): acordeón accesible con botón "Apariencia" (aria-expanded, aria-controls, chevron que gira) que al abrirse muestra tres radios reales: Claro, Oscuro, Automático. Animar la apertura con grid-template-rows 0fr a 1fr.
- Envuelve <App /> con GoogleProvider en main.tsx.
Tipado estricto, sin any. Corre npm run build al terminar.
```

## Paso 3: menú de navegación

```
Paso 3: Navbar.
- src/hooks/useScrollSpy.ts: IntersectionObserver que devuelve el id de la sección visible y actualiza seccionActiva del contexto.
- src/components/Navbar.tsx (+ .css): header fijo (sticky) con efecto de vidrio (backdrop-filter con respaldo sólido), a la izquierda el nombre "DevFest 2026" con cuatro puntos de colores de Google, y el menú generado desde `menu` de data/evento.ts en este orden: Inicio, Conferencias, Galería, Glosario, Conclusión.
- Clic en un enlace usa irA(id). El enlace activo lleva un subrayado con el degradado Gemini animado suave.
- En escritorio el AcordeonTema va a la derecha. En móvil (menos de 860 px) el menú pasa a hamburguesa con panel desplegable que incluye el AcordeonTema, se cierra al elegir una opción y con Esc, y bloquea el scroll del fondo mientras está abierto.
- HTML semántico (header, nav, aria-label), áreas táctiles de 44 px mínimo y safe-area-inset-top.
Corre npm run build al terminar.
```

## Paso 4: sección Inicio

```
Paso 4: completar src/components/InicioGoogle.tsx (+ .css) como sección con id="inicio".
- Datos desde `evento` y `portada` de data/evento.ts: titular (h1), bajada, y una fila con fecha, horario, lugar y organizador, cada dato con su icono SVG simple en línea.
- Dos botones: el principal lleva a Conferencias y el secundario a Conclusión (usa irA).
- Fondo con halo tipo Gemini: 2 o 3 radial-gradient desenfocados con los colores de Google que se mueven y cambian de tono muy despacio (20 a 30 s). Es el único efecto grande de la página, que se vea llamativo pero suave.
- Altura mínima min-height: calc(100dvh - var(--nav-h)), contenido centrado, titular con clamp() grande.
- Con prefers-reduced-motion el halo queda estático.
Corre npm run build al terminar.
```

## Paso 5: carrusel reutilizable

```
Paso 5: src/components/Carrusel.tsx (+ .css), reutilizable.
Props: imagenes: { src: string; alt: string }[], intervalo?: number (5000 por defecto), titulo: string.
- Transición de fundido entre imágenes, aspect-ratio 16/9, object-fit cover, loading="lazy".
- Autoplay que se pausa con hover, foco, toque, pestaña oculta (visibilitychange) y cuando el carrusel sale de pantalla (IntersectionObserver). Sin autoplay si prefers-reduced-motion: reduce.
- Flechas anterior/siguiente, puntos indicadores con aria-label, deslizamiento táctil (pointer events) y teclado (flechas izquierda/derecha cuando tiene foco).
- Si una imagen falla (onError), mostrar un marcador con degradado de colores Google y el texto "Imagen pendiente: <nombre del archivo>".
- Con una sola imagen no hay controles ni autoplay.
- Borde del carrusel con brillo giratorio conic-gradient usando @property --angulo (respaldo estático si no hay soporte).
- role="region", aria-roledescription="carrusel", aria-live="off" mientras hace autoplay.
Corre npm run build al terminar.
```

## Paso 6: sección Conferencias

```
Paso 6: src/components/Conferencias.tsx (+ .css), sección con id="conferencias".
- Encabezado de sección con título y una línea de contexto. Datos desde `conferencias` de data/conferencias.ts, en orden.
- Un ConferenciaItem por cada una (article con aria-labelledby), con id propio (conferencia-1...) para poder saltar a ella:
  · Carrusel con las imágenes de la conferencia.
  · Número grande (1 a 4) con el color de la conferencia (azul, rojo, amarillo, verde de Google), etiqueta de tipo (Taller o Ponencia), título (h3), horario, duración, sala y conferencistas con su rol.
  · Resumen siempre visible. Idea central y puntos clave dentro de un <details> accesible con animación suave.
  · Herramientas como chips.
  · Bloque "Para llevarnos" con `paraLlevar`.
  · Botón con recurso.etiqueta: si recurso.url está vacío se muestra deshabilitado con aria-disabled y el texto "Próximamente"; si tiene URL abre en pestaña nueva con rel="noopener noreferrer".
- Escritorio: imagen y texto lado a lado, alternando izquierda y derecha. Móvil: imagen arriba, texto abajo.
- Cuida el contraste: el amarillo solo como barra o fondo con texto oscuro encima, nunca como texto sobre fondo claro.
Corre npm run build al terminar.
```

## Paso 7: botones de scroll

```
Paso 7: src/components/BotonesScroll.tsx (+ .css).
- Botones flotantes en la esquina inferior derecha (respetando env(safe-area-inset-bottom)): "Sección anterior", "Sección siguiente" y "Volver arriba". Usan el orden del menú y la seccionActiva del contexto; deshabilitar anterior en Inicio y siguiente en Conclusión.
- El botón de volver arriba aparece solo después de bajar más de una pantalla.
- Dentro de la sección Conferencias, agregar un índice con 4 píldoras (1 a 4), sticky bajo el Navbar, que salta a cada conferencia con scroll suave y marca la que está visible.
- El scroll normal de rueda y dedo no se toca: estos botones solo ayudan.
- Todos con aria-label claro, foco visible, 44 px mínimo, y que no tapen contenido importante en pantallas de 320 px.
Corre npm run build al terminar.
```

## Paso 8: Galería

```
Paso 8: src/components/Galeria.tsx (+ .css), sección con id="galeria".
- Datos desde `galeria` de data/evento.ts (galeria1.jpg, galeria2.jpg...).
- Cuadrícula responsive con repeat(auto-fit, minmax(min(100%, 240px), 1fr)), imágenes con aspect-ratio uniforme, object-fit cover, loading="lazy" y esquinas redondeadas.
- Clic en una foto abre un visor ampliado (dialog accesible con foco atrapado): cerrar con Esc o clic fuera, flechas del teclado y botones para ir a la anterior o siguiente, contador "3 de 12".
- Si una imagen falla, mostrar el marcador "Foto pendiente: galeriaN.jpg" y no abrir el visor en esa tarjeta.
- Hover suave solo en dispositivos con puntero (@media (hover: hover)).
Corre npm run build al terminar.
```

## Paso 9: Glosario

```
Paso 9: src/components/Glosario.tsx (+ .css), sección con id="glosario".
- Datos desde `glosario` de data/glosario.ts (18 términos).
- Buscador de texto (ignora tildes y mayúsculas) y filtro por conferencia con chips: Todas, Conferencia 1, 2, 3 y 4. Mostrar el contador de resultados con aria-live="polite" y un mensaje claro si no hay coincidencias.
- Cada término en una tarjeta con su nombre (h3), definición y chips de las conferencias donde se vio, con el mismo color de esa conferencia.
- Cuadrícula responsive auto-fit con minmax(min(100%, 280px), 1fr).
Corre npm run build al terminar.
```

## Paso 10: Conclusión

```
Paso 10: src/components/Conclusion.tsx (+ .css), sección con id="conclusion".
- Datos desde `conclusion` de data/evento.ts: título (h2), párrafos, los 4 aprendizajes (cada uno con el color de su conferencia) y el cierre.
- Bloque de video 16:9: si conclusion.videoUrl tiene valor, renderizar un <iframe> con src=videoUrl, title=videoTitulo, loading="lazy", allowFullScreen y atributo allow adecuado; si está vacío, mostrar un marcador con degradado suave y el texto "El video llegará pronto".
- Diseño: texto en una columna de máximo 65ch y el video al lado en escritorio, apilados en móvil.
Corre npm run build al terminar.
```

## Paso 11: Footer

```
Paso 11: src/components/Footer.tsx (+ .css).
- Texto exacto: "Omar Rosario y Joshua Palomo · DevFest 2026 Google", todo dentro de un único <a> hacia evento.urlOficial con target="_blank" y rel="noopener noreferrer".
- Debajo, en letra pequeña: "Proyecto personal. No es un sitio oficial de Google ni de GDG."
- Línea superior con el degradado arcoíris animado de 3 px. Centrado, con safe-area-inset-bottom.
Corre npm run build al terminar.
```

## Paso 12: ensamblar App

```
Paso 12: ensamblar src/App.tsx.
Orden dentro de <main>: InicioGoogle, Conferencias, Galeria, Glosario, Conclusion. Antes de main va Navbar y después Footer. BotonesScroll va al final. Agrega un enlace "Saltar al contenido" visible solo con foco. Inicializa useScrollSpy con los ids del menú. Verifica que no queden imports sin usar y corre npm run build y npm run lint.
```

## Paso 13: revisión final

```
Paso 13: auditoría final, sin añadir funciones nuevas.
1. Revisa cada sección a 320, 375, 768, 1024, 1440 y 1920 px y corrige desbordes, scroll horizontal, textos cortados y tamaños táctiles.
2. Revisa contraste AA en tema claro y oscuro, y que el cambio de tema sea suave y sin parpadeo al cargar.
3. Revisa teclado: Tab pasa por menú, acordeón, carruseles, píldoras, galería y visor; Esc cierra menú móvil y visor.
4. Revisa prefers-reduced-motion: sin autoplay, sin arcoíris animado, sin scroll suave.
5. Revisa que ningún texto de contenido esté escrito a mano en los componentes.
6. Corre npm run build y npm run lint y entrégame la lista de problemas corregidos y los que quedan.
```

---

## Cuando tengas el material

- **Fotos de conferencias:** `public/images/conferencias/conferencia1.jpg`, `conferencia1-2.jpg`, `conferencia1-3.jpg`, luego `conferencia2.jpg`, etc. Si de una conferencia tienes menos fotos, borra las líneas que sobren en `fotos()` de `conferencias.ts`.
- **Fotos de galería:** `public/images/galeria/galeria1.jpg`, `galeria2.jpg`... y ajusta `TOTAL_FOTOS_GALERIA` en `evento.ts`.
- **Video:** súbelo a YouTube y pega el enlace de inserción (`https://www.youtube-nocookie.com/embed/ID`) en `conclusion.videoUrl`.
- **Botones de recursos:** pega los enlaces de "Ver materiales", "Ver video" y "Ver diapositivas" en el campo `recurso.url` de cada conferencia.
