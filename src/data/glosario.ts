// src/data/glosario.ts
// 18 términos de las 4 conferencias. `conferencias` indica en cuáles se vio (1 a 4).

export interface Termino {
  termino: string;
  definicion: string;
  conferencias: number[];
}

export const glosario: Termino[] = [
  {
    termino: 'Prompt como especificación',
    definicion:
      'Forma de escribir la instrucción a la IA como una especificación técnica clara (qué entra, qué debe hacer, qué sale) en lugar de una pregunta suelta. Así la solución resultante es funcional y repetible.',
    conferencias: [1],
  },
  {
    termino: 'Google AI Studio',
    definicion:
      'Entorno web de Google para diseñar y probar prompts con modelos Gemini. En el taller se usó una sola vez, en la fase de diseño, para generar el código base.',
    conferencias: [1],
  },
  {
    termino: 'Google Apps Script',
    definicion:
      'Plataforma de Google basada en JavaScript que permite automatizar y conectar Sheets, Docs, Slides y Gmail sin montar servidores propios.',
    conferencias: [1],
  },
  {
    termino: 'Backend sin servidor propio',
    definicion:
      'Lógica que corre en la nube de un proveedor, en este caso Apps Script, sin que tengas que administrar infraestructura. Un solo archivo puede levantar todo el flujo.',
    conferencias: [1],
  },
  {
    termino: 'Sheets como base de datos',
    definicion:
      'Uso de una hoja de cálculo como almacén central de variables y registros. El flujo lee esos datos para generar correos, documentos y presentaciones.',
    conferencias: [1],
  },
  {
    termino: 'Agente de IA',
    definicion:
      'Programa que usa un modelo de lenguaje con una instrucción, un rol definido y, a menudo, herramientas para completar una tarea. La instrucción es lo que crea al agente.',
    conferencias: [2, 4],
  },
  {
    termino: 'Arquitectura multiagente',
    definicion:
      'Diseño en el que varios agentes especializados cooperan en lugar de depender de un único asistente generalista.',
    conferencias: [2],
  },
  {
    termino: 'Procesamiento en paralelo',
    definicion:
      'Ejecutar varias tareas al mismo tiempo. En fila, el sistema es tan lento como su paso más lento; en paralelo, el tiempo total de espera baja.',
    conferencias: [2],
  },
  {
    termino: 'Fan-out / fan-in',
    definicion:
      'Patrón en el que una solicitud se reparte a varios agentes simultáneos (fan-out) y luego sus resultados se reúnen en una sola respuesta (fan-in).',
    conferencias: [2],
  },
  {
    termino: 'Salida en JSON',
    definicion:
      'Formato de datos estructurado con campos fijos. Si cada agente entrega JSON, los demás procesos pueden leer y enrutar su respuesta sin ambigüedad.',
    conferencias: [2],
  },
  {
    termino: 'Defensa en capas',
    definicion:
      'Estrategia de verificación en la que ninguna capa se considera suficiente por sí sola. Se combinan controles continuos y un agente auditor que revisa riesgos antes de validar la respuesta final.',
    conferencias: [2],
  },
  {
    termino: 'Ingeniería de contexto',
    definicion:
      'Práctica de darle al modelo mejor información (referencias, investigación previa, nivel de detalle) en lugar de simplemente pedirle más cosas.',
    conferencias: [3],
  },
  {
    termino: 'Iteración corta',
    definicion:
      'Trabajar en ciclos breves de revisión y ajuste hasta llegar al resultado, en vez de esperar la perfección en un único intento.',
    conferencias: [3],
  },
  {
    termino: 'Render',
    definicion:
      'Proceso de generar la imagen final a partir de una escena 3D (modelos, luces, materiales y cámara). En el taller, la meta del flujo construido con Blender y un agente de IA.',
    conferencias: [3],
  },
  {
    termino: 'LLM-as-a-Judge',
    definicion:
      'Técnica que usa un modelo de lenguaje para evaluar las respuestas de otros sistemas. Permite evaluar a gran escala, pero el juez también puede equivocarse y debe auditarse.',
    conferencias: [4],
  },
  {
    termino: 'GEval',
    definicion:
      'Método de evaluación que le pide a un modelo de lenguaje puntuar una respuesta según criterios escritos en lenguaje natural. En la ponencia se aplicó con Claude como juez.',
    conferencias: [4],
  },
  {
    termino: 'OpenTelemetry',
    definicion:
      'Estándar abierto de observabilidad para recolectar trazas, métricas y registros. Permite ver qué hizo cada agente, qué herramientas llamó y cuánto tardó.',
    conferencias: [4],
  },
  {
    termino: 'Regresión',
    definicion:
      'Empeoramiento de un comportamiento que antes funcionaba bien después de un cambio. La evaluación de 7.500 casos permitió detectarlas en los agentes.',
    conferencias: [4],
  },
];
