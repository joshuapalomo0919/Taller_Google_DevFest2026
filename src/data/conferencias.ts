// src/data/conferencias.ts
// Las 4 sesiones del DevFest Bogotá 2026, en el orden del día.
// Los componentes solo leen este archivo: edita los textos aquí.

export type TipoSesion = 'Taller' | 'Ponencia';
export type ColorGoogle = 'azul' | 'rojo' | 'amarillo' | 'verde';

export interface Imagen {
  src: string;
  alt: string;
}

export interface Conferencista {
  nombre: string;
  rol: string;
}

export interface Conferencia {
  id: string;
  orden: number;
  tipo: TipoSesion;
  titulo: string;
  horario: string;
  duracion: string;
  sala: string;
  conferencistas: Conferencista[];
  resumen: string;
  ideaCentral: string;
  puntosClave: string[];
  herramientas: string[];
  paraLlevar: string;
  color: ColorGoogle;
  imagenes: Imagen[];
  /** Si `url` está vacía, el botón se muestra deshabilitado. */
  recurso: { etiqueta: string; url: string };
}

// Cada conferencia tiene 3 espacios de imagen para el carrusel:
//   public/images/conferencias/conferencia1.jpg, conferencia1-2.jpg, conferencia1-3.jpg
// Si solo tienes una foto, deja una sola línea y el carrusel no hará autoplay.
type DescripcionesFoto = readonly [string, string, string];

const fotos = (n: number, descripciones: DescripcionesFoto): Imagen[] => [
  { src: `/images/conferencias/conferencia${n}.jpg`, alt: descripciones[0] },
  { src: `/images/conferencias/conferencia${n}-2.jpg`, alt: descripciones[1] },
  { src: `/images/conferencias/conferencia${n}-3.jpg`, alt: descripciones[2] },
];

export const conferencias: Conferencia[] = [
  {
    id: 'conferencia-1',
    orden: 1,
    tipo: 'Taller',
    titulo: 'Automatiza Google Workspace con AI Studio y Apps Script, sin gastar IA en cada uso',
    horario: '09:30 – 11:00',
    duracion: '90 min',
    sala: 'Sala Adportas 417 – Salón Workshops 4',
    conferencistas: [
      { nombre: 'Pablo Ardila Parra', rol: 'Ingeniero Civil' },
      { nombre: 'Cesar Camilo Lopez Deaza', rol: 'Ingeniero Civil · Inversión Pública' },
    ],
    resumen:
      'Cómo convertir datos de Sheets en correos, documentos y presentaciones: la IA diseña el flujo una vez y Apps Script lo ejecuta cada vez que lo necesites.',
    ideaCentral:
      'El costo de usar IA en cada ejecución se evita usando Google AI Studio una sola vez, en la etapa de diseño, para generar la lógica. Después el flujo corre en Google Apps Script de forma automática y gratuita. La clave es un cambio de mentalidad: el prompt no es una pregunta, es una especificación.',
    puntosClave: [
      'AI Studio se usa una sola vez para redactar la especificación y generar el código base.',
      'Un solo archivo de Apps Script levanta toda la infraestructura y funciona como backend, sin servidores externos.',
      'Google Sheets es la base de datos central donde viven las variables del sistema.',
      'Con esos datos se generan correos, documentos y presentaciones de forma repetible.',
      'Caso práctico: una aplicación web inmobiliaria construida con una base de datos en Sheets y una secuencia de 5 prompts.',
    ],
    herramientas: [
      'Google AI Studio',
      'Google Apps Script',
      'Google Sheets',
      'Google Docs',
      'Google Slides',
      'Gmail',
    ],
    paraLlevar:
      'Perfiles que no vienen del software, como ingenieros civiles, pueden crear herramientas propias sin infraestructura compleja ni costos recurrentes de IA.',
    color: 'azul',
    imagenes: fotos(1, [
      'Pablo Ardila Parra y Cesar Camilo Lopez posan juntos al terminar el taller de automatización.',
      'Pablo Ardila Parra y Cesar Camilo Lopez presentan el flujo de automatización ante los asistentes.',
      'Los talleristas explican una diapositiva sobre Google Sheets y Apps Script frente al grupo.',
    ]),
    recurso: { etiqueta: 'Ver materiales', url: '' },
  },
  {
    id: 'conferencia-2',
    orden: 2,
    tipo: 'Taller',
    titulo: 'Agentes en paralelo en Google Workspace: el público pone la carga',
    horario: '11:15 – 12:45',
    duracion: '90 min',
    sala: 'Sala Adportas 416 – Salón Workshops 1',
    conferencistas: [
      { nombre: 'Ana Milena Alonso Cantor', rol: 'Consultora Empresarial y Facilitadora de IA' },
    ],
    resumen:
      'Cinco agentes procesan en paralelo las solicitudes que envía el público: clasifican, extraen datos, calculan plazos, redactan respuestas y revisan riesgos.',
    ideaCentral:
      'Pasar de un único asistente generalista a un sistema multiagente. Si los agentes trabajan en fila, el sistema es tan lento como su paso más lento; en paralelo, cada uno trabaja a la vez y el tiempo de respuesta baja. Además, la instrucción es lo que crea al agente: cada uno necesita un rol, una entrada y una salida fija.',
    puntosClave: [
      'Un agente clasificador interpreta lo que escribe el usuario y lo estructura en JSON para enrutarlo con exactitud.',
      'Fan-out: varios agentes especializados procesan la misma solicitud al mismo tiempo.',
      'Cinco roles: clasificar, extraer datos, calcular plazos legales, redactar respuestas y auditar riesgos.',
      'Fan-in con defensa en capas: se consolidan los resultados y un agente auditor revisa riesgos antes de validar la respuesta.',
      'En vivo: cinco agentes atendieron las solicitudes enviadas por el público sin salir de Google Workspace.',
    ],
    herramientas: [
      'Google Workspace',
      'Arquitectura multiagente',
      'Procesamiento en paralelo',
      'Fan-out / fan-in',
      'Salidas en JSON',
      'Defensa en capas',
    ],
    paraLlevar:
      'No basta con pedirle todo a un solo prompt. Dividir el trabajo en agentes pequeños con entradas y salidas fijas, ejecutarlos en paralelo y verificar en capas da automatizaciones más rápidas, confiables y listas para demanda real.',
    color: 'rojo',
    imagenes: fotos(2, [
      'Ana Milena Alonso posa junto a una diapositiva con un código QR durante el taller de agentes.',
      'Ana Milena Alonso presenta el ejercicio de agentes en paralelo ante los asistentes.',
      'La tallerista muestra en pantalla una aplicación de Gemini mientras explica el flujo multiagente.',
    ]),
    recurso: { etiqueta: 'Ver video', url: '' },
  },
  {
    id: 'conferencia-3',
    orden: 3,
    tipo: 'Taller',
    titulo: 'Del prompt al render: crea escenas 3D con IA en Blender',
    horario: '14:00 – 15:30',
    duracion: '90 min',
    sala: 'Sala Adportas 416 – Salón Workshops 1',
    conferencistas: [
      {
        nombre: 'Edwar Diaz',
        rol: 'Embajador de Devin (Cognition) · Senior Full-Stack, Cloud & AI Engineer',
      },
    ],
    resumen:
      'Cómo llevar una idea del prompt al render conectando un agente de IA a Blender, con contexto de calidad y revisiones cortas.',
    ideaCentral:
      'No existe el comando mágico que entrega una escena 3D terminada. El resultado rara vez sale a la primera, y el truco no es pedirle más cosas a la IA sino darle mejor contexto y más detalle. Con un agente conectado a Blender, la IA deja de ser un generador aislado y pasa a ser un asistente técnico que construye y ajusta la escena paso a paso.',
    puntosClave: [
      'Referencias visuales: imágenes que orientan la estética, la composición y las proporciones antes de modelar.',
      'Investigación previa: reunir contexto técnico y visual del objeto o escenario antes de escribir las instrucciones.',
      'Un agente conectado a Blender traduce las especificaciones en acciones dentro del entorno 3D.',
      'Revisiones cortas e iterativas: ciclos breves de validación y ajuste en lugar de esperar un resultado perfecto al primer intento.',
    ],
    herramientas: [
      'Blender',
      'Agentes de IA conectados',
      'Ingeniería de contexto',
      'Flujo iterativo hasta el render',
    ],
    paraLlevar:
      'La IA acelera la producción 3D cuando se combina con contexto de calidad, referencias visuales y revisiones cortas. El criterio del creador sigue siendo el motor detrás del render final.',
    color: 'amarillo',
    imagenes: fotos(3, [
      'Edwar Diaz posa frente a una diapositiva de cierre con los logos de GDG y Cognition.',
      'Edwar Diaz explica cómo dar mejor contexto a un agente conectado a Blender.',
      'Vista amplia del taller de Blender con Edwar Diaz frente a los asistentes.',
    ]),
    recurso: { etiqueta: 'Ver diapositivas', url: '' },
  },
  {
    id: 'conferencia-4',
    orden: 4,
    tipo: 'Ponencia',
    titulo: 'El juez también se equivoca: lo que aprendimos evaluando agentes en producción con GEval y Claude',
    horario: '15:50 – 17:20',
    duracion: '90 min',
    sala: 'Sala Nexus',
    conferencistas: [{ nombre: 'Ana Maria Rincon', rol: 'Machine Learning Engineer' }],
    resumen:
      'Una evaluación de 7.500 casos reveló regresiones y respuestas correctas penalizadas por el juez. Así evaluó un equipo quince agentes con GEval y Claude.',
    ideaCentral:
      'Cuando los agentes llegan a producción no basta con probarlos a mano: se necesitan evaluaciones automáticas como GEval con modelos como Claude. Pero el juez automático también se equivoca, así que las métricas deben auditarse con el mismo rigor que los agentes que evalúan.',
    puntosClave: [
      'Todo agente parte de instrucción + herramientas + agentes; seguir su interacción permite detectar dónde falla una decisión.',
      'OpenTelemetry hace visibles las trazas, las llamadas a herramientas y los tiempos de ejecución de cada uno de los 15 agentes.',
      'La evaluación de 7.500 casos reveló regresiones y respuestas correctas penalizadas injustamente por el juez.',
      'Manipular la información o el contexto de entrada puede confundir a un agente, por eso hay que validar las respuestas y también los criterios del juez.',
    ],
    herramientas: [
      'GEval',
      'Claude',
      'OpenTelemetry',
      'LLM-as-a-Judge',
      'Seguridad y robustez de agentes',
    ],
    paraLlevar:
      'Construir agentes es solo la mitad del camino. La otra mitad es medirlos con trazabilidad, desconfiar sanamente de las evaluaciones automáticas y protegerlos frente a la manipulación de datos.',
    color: 'verde',
    imagenes: fotos(4, [
      'Retrato de una mujer en un jardín del campus, con vegetación al fondo.',
      'Asistentes observan una ponencia sobre evaluación de agentes proyectada en dos pantallas.',
      'Un ponente explica resultados de evaluación de agentes ante el público del auditorio.',
    ]),
    recurso: { etiqueta: 'Ver materiales', url: '' },
  },
];
