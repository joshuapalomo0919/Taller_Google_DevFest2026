// src/data/evento.ts
// Datos generales del evento, menú, portada, conclusión y galería.

export const evento = {
  nombre: 'DevFest Bogotá 2026',
  organiza: 'GDG Bogotá · Google Developer Groups',
  fecha: 'Sábado, 28 de noviembre de 2026',
  horario: '8:00 a. m. – 5:00 p. m. (GMT-5)',
  lugar: 'Universidad de La Sabana',
  ciudad: 'Chía, Cundinamarca',
  urlOficial:
    'https://gdg.community.dev/events/details/google-gdg-bogota-presents-devfest-bogota-2026/',
  descripcion:
    'Un día para explorar las innovaciones del ecosistema Google: inteligencia artificial, desarrollo de software, nube, automatización y productividad, junto a una comunidad de desarrolladores, estudiantes y entusiastas de la tecnología.',
  autores: ['Omar Rosario', 'Joshua Palomo'],
} as const;

// Orden exacto del menú. `id` = id de la sección en la página.
export const menu = [
  { id: 'inicio', etiqueta: 'Inicio' },
  { id: 'conferencias', etiqueta: 'Conferencias' },
  { id: 'galeria', etiqueta: 'Galería' },
  { id: 'glosario', etiqueta: 'Glosario' },
  { id: 'conclusion', etiqueta: 'Conclusión' },
] as const;

export type IdSeccion = (typeof menu)[number]['id'];

export const portada = {
  titular: 'Cuatro sesiones sobre IA que vivimos en el DevFest Bogotá 2026',
  bajada:
    'Tres talleres y una ponencia en la Universidad de La Sabana: automatización con Apps Script, agentes en paralelo, escenas 3D con IA y evaluación de agentes en producción.',
  cta: { etiqueta: 'Ver las conferencias', destino: 'conferencias' as IdSeccion },
  ctaSecundario: { etiqueta: 'Leer la conclusión', destino: 'conclusion' as IdSeccion },
};

export const conclusion = {
  titulo: 'Cuatro sesiones, una misma idea: la IA funciona cuando se diseña con criterio',
  parrafos: [
    'Salimos del DevFest Bogotá 2026 con una certeza: la inteligencia artificial no es un botón mágico. Los cuatro espacios en los que participamos mostraron, desde ángulos distintos, que los mejores resultados llegan cuando alguien piensa el sistema antes de pedirle algo a la IA.',
    'Aprendimos a escribir prompts como especificaciones y a usar la IA una sola vez para dejar automatizaciones que corren gratis en Google Workspace. Vimos cómo repartir el trabajo entre agentes pequeños que se ejecutan en paralelo. Entendimos que en 3D, como en cualquier creación, el contexto y las revisiones cortas valen más que pedir más. Y cerramos con una advertencia valiosa: hasta el juez automático se equivoca, así que medir, rastrear y desconfiar sanamente también es parte del trabajo.',
    'En todos los casos el criterio humano sigue siendo el motor. La IA acelera; quienes decidimos qué construir, con qué contexto y cómo verificarlo somos nosotros.',
  ],
  aprendizajes: [
    { conferencia: 1, frase: 'Usa la IA para diseñar una vez y automatiza para siempre.' },
    { conferencia: 2, frase: 'Divide el trabajo en agentes pequeños con salidas fijas y ejecútalos en paralelo.' },
    { conferencia: 3, frase: 'Mejor contexto y revisiones cortas valen más que un prompt más largo.' },
    { conferencia: 4, frase: 'Mide a tus agentes, y también a tu juez.' },
  ],
  cierre:
    'Gracias a GDG Bogotá y a la Universidad de La Sabana por un día que nos dejó muchas ideas por construir.',
  // Cuando tengas el video en YouTube, pega aquí el enlace de inserción:
  // 'https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO'
  videoUrl: '',
  videoTitulo: 'Video resumen de nuestra experiencia en el DevFest Bogotá 2026',
};

// Fotos del evento: public/images/galeria/galeria1.jpg, galeria2.jpg ...
// Cambia TOTAL_FOTOS_GALERIA según cuántas subas.
export const TOTAL_FOTOS_GALERIA = 12;

export const galeria = Array.from({ length: TOTAL_FOTOS_GALERIA }, (_, i) => ({
  src: `/images/galeria/galeria${i + 1}.jpg`,
  alt: `Foto ${i + 1} de nuestra experiencia en el DevFest Bogotá 2026`,
  nombreArchivo: `galeria${i + 1}.jpg`,
}));
