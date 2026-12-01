// Datos del sitio. Todo lo visible sale de aquí; los componentes solo presentan.
export const profile = {
  name: 'Alejandro Rivas',
  initials: 'AR',
  role: 'Senior Engineer en EPAM Systems',
  location: 'Santo Domingo, Ecuador',
  email: 'jarl.alejandro@gmail.com',
  github: 'https://github.com/jarl-alejandro',
  linkedin: 'https://www.linkedin.com/in/alejandro-rivas-a76750315/',
  /** Ruta pública al CV (p. ej. '/cv.pdf'). Vacío = el botón no se muestra. */
  cvUrl: '',
  /** Ruta pública a tu foto (p. ej. '/me.jpg'). Vacío = se muestran las iniciales. */
  photo: '',
  /** Años de experiencia, p. ej. '6'. Vacío = la tarjeta no se muestra. */
  yearsOfExperience: '',
  status: ['$ status', 'learning --ai'],
};

export const now = {
  highlight: {
    kicker: 'EPAM SYSTEMS · CLIENTE BANCARIO',
    title: 'Contratado como Frontend Senior, trabajando como full stack.',
    description:
      'Construyo microservicios en Java Spring Boot con patrones de resiliencia y las interfaces en Angular para un cliente del sector bancario.',
  },
  cards: [
    {
      icon: 'sparkle',
      title: 'Rumbo a AI Engineer',
      description:
        'Aprendiendo a fondo cómo llevar la inteligencia artificial a productos reales.',
      tone: 'primary-container',
      shape: 'leaf-start',
    },
    {
      icon: 'server',
      title: 'Backend',
      description:
        'Microservicios con Spring Boot pensados para fallar con elegancia.',
      tone: 'surface',
      shape: 'leaf-end',
    },
    {
      icon: 'code',
      title: 'Frontend',
      description:
        'Aplicaciones en Angular, mi especialidad de base como Frontend Senior.',
      tone: 'surface',
      shape: 'round',
    },
  ],
} as const;

export const stack: { label: string; emphasis?: 'inverse' | 'primary' }[] = [
  { label: 'Java' },
  { label: 'Spring Boot' },
  { label: 'Microservicios', emphasis: 'inverse' },
  { label: 'Resiliencia' },
  { label: 'Angular' },
  { label: 'TypeScript' },
  { label: 'React' },
  { label: 'Azure' },
  { label: 'Docker' },
  { label: 'IA aplicada', emphasis: 'primary' },
];

export const projects = [
  {
    title: 'Rivora',
    description:
      'Servidor MCP para registrar ingresos y gastos y consultar tus finanzas personales desde el chat.',
    tags: ['MCP', 'TypeScript', 'Convex'],
    href: '/work/rivora/',
    art: 'Rivora.',
    tone: 'primary-container',
    shape: 'round',
  },
  {
    title: 'De la interfaz al sistema',
    description:
      'Una exploración de arquitectura API-first: contratos claros entre frontend y backend.',
    tags: ['OpenAPI', 'Microservicios'],
    href: '/notes/interfaces-y-sistemas/',
    art: 'API → UI',
    tone: 'inverse',
    shape: 'notch-end',
  },
  {
    title: 'Engineering notebook',
    description: 'Ideas, decisiones y aprendizaje en público.',
    tags: ['Arquitectura', 'IA'],
    href: '#blog',
    art: '{ notes }',
    tone: 'primary',
    shape: 'notch-start',
  },
] as const;

export const notes = [
  {
    slug: 'contratos-antes-del-codigo',
    category: 'API DESIGN',
    title: 'Primero el contrato. Después el código.',
    excerpt: 'Una forma de reducir ambigüedad antes de implementar una API.',
    paragraphs: [
      'Una API es un acuerdo entre sistemas. Antes de elegir controladores o entidades, me interesa definir qué necesita el consumidor, qué significa cada operación y qué puede salir mal.',
      'Mi punto de partida es describir recursos, ejemplos de solicitudes y respuestas, y un modelo de errores consistente. Un documento OpenAPI permite revisar ese acuerdo con frontend y backend sin esperar a la implementación.',
      'El contrato no reemplaza las conversaciones. Las hace concretas: ¿qué ocurre si una solicitud se repite?, ¿cómo evoluciona un campo?, ¿qué necesita saber el consumidor cuando algo falla?',
      'Después implementaría pruebas de contrato y validación en CI. El objetivo no es producir más documentación, sino detectar desacuerdos antes de que lleguen a producción.',
    ],
  },
  {
    slug: 'interfaces-y-sistemas',
    category: 'ARCHITECTURE',
    title: 'Una buena interfaz empieza mucho antes del UI.',
    excerpt:
      'La experiencia de usuario también depende de las decisiones de arquitectura.',
    paragraphs: [
      'Una pantalla rápida no depende únicamente de sus componentes. También depende de la forma de sus datos, de las llamadas que necesita y de cómo responde el sistema ante un fallo.',
      'Me gusta pensar la interfaz desde sus estados: inicial, cargando, vacío, éxito y error. Cada uno revela decisiones que el contrato de la API debe apoyar.',
      'Antes de dividir una aplicación en microfrontends, preguntaría si los equipos realmente necesitan desplegar de forma independiente. Esa autonomía tiene un coste de integración, diseño compartido y operación.',
      'Mi criterio es empezar con la separación más sencilla que permita evolucionar. Una frontera útil expresa una responsabilidad del negocio, no solamente una carpeta diferente.',
    ],
  },
  {
    slug: 'construir-para-operar',
    category: 'ENGINEERING',
    title: 'El deploy no es la línea de meta.',
    excerpt: 'Pensar en la operación desde el primer diseño.',
    paragraphs: [
      'Entregar una funcionalidad no termina cuando compila. También hay que poder saber si funciona y entender qué ocurrió cuando deja de hacerlo.',
      'Al diseñar un servicio, definiría señales ligadas a la experiencia del usuario: latencia, errores y disponibilidad de los flujos importantes. Los logs necesitan contexto, pero nunca secretos ni información personal innecesaria.',
      'Los timeouts y los reintentos deben tener límites explícitos. Reintentar sin considerar idempotencia puede duplicar operaciones; reintentar sin límites puede amplificar una caída.',
      'Para mí, operar forma parte del diseño: un despliegue reversible, indicadores comprensibles y una ruta clara para investigar problemas son parte de una entrega completa.',
    ],
  },
];
