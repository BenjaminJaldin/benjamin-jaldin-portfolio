import {
  Code2,
  Database,
  Globe,
  Server,
  Smartphone,
  GitBranch,
  type LucideIcon,
} from 'lucide-react';

export const personalInfo = {
  name: 'Benjamín Iván Jaldin Ordoiza',
  title: 'Ingeniero Informático',
  subtitle: 'Desarrollo Web | Automatización | Backend',
  description:
    'Ingeniero Informático titulado con experiencia en desarrollo web, automatización de procesos, gestión documental y creación de soluciones tecnológicas orientadas a mejorar procesos mediante software.',
  location: 'Iquique, Chile',
  email: 'ordoizabenjamin@gmail.com',
  phone: '+56 9 3417 9749',
  cvPath: '/assets/CV_Benjamin_Jaldin_Ordoiza.pdf',
};

export const aboutCards = [
  'Resolución de problemas',
  'Automatización de procesos',
  'Desarrollo de aplicaciones web',
  'Aprendizaje continuo',
  'Adaptación tecnológica',
];

export const aboutText =
  'Soy Ingeniero Informático titulado, enfocado en desarrollar soluciones tecnológicas eficientes mediante programación, automatización y herramientas modernas. Tengo experiencia trabajando con plataformas existentes, creación de sistemas de gestión y optimización de procesos administrativos.';

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programación',
    icon: Code2,
    skills: ['Python', 'Java (POO)', 'PHP', 'HTML', 'CSS'],
  },
  {
    title: 'Backend y Servicios',
    icon: Server,
    skills: ['Supabase', 'Bases de datos', 'Autenticación', 'CRUD', 'Resend'],
  },
  {
    title: 'Desarrollo Web',
    icon: Globe,
    skills: ['WordPress', 'React', 'Desarrollo frontend', 'Desarrollo backend'],
  },
  {
    title: 'Infraestructura',
    icon: Database,
    skills: ['Cloudflare', 'Hosting', 'Seguridad web'],
  },
  {
    title: 'Desarrollo Móvil',
    icon: Smartphone,
    skills: ['Android', 'Flutter'],
  },
  {
    title: 'Modelado',
    icon: GitBranch,
    skills: ['BPMN', 'Bizagi', 'UML', 'Diagramas de flujo', 'Casos de uso'],
  },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  improvements: { change: string; result: string }[];
  technologies: string[];
  image?: { file: string; alt: string; width: number; height: number };
}

export const projects: Project[] = [
  {
    id: 'naxos',
    category: 'Gestión empresarial · 2026',
    title: 'NAXOS · Plataforma de gestión',
    description: 'En una maestranza, cotizar un trabajo y llevarlo a producción exige coordinar compras, bodega y planificación. Desarrollé e integré los módulos que permiten a estas áreas seguir un mismo proyecto.',
    problem: "NAXOS no contaba con una plataforma interna para coordinar el trabajo comercial, las compras, la bodega y la planificación.",
    solution: "Desarrollé una plataforma compartida para seguir un proyecto desde la cotización hasta la ejecución, con herramientas para cada área.",
    improvements: [
      { change: "Horas hombre, costos y cotizaciones", result: "El equipo comercial puede calcular el costo de un trabajo y generar su cotización en PDF con los valores registrados." },
      { change: "Compras, proveedores e inventario", result: "Bodega puede consultar existencias de materiales y EPP al preparar una compra y recuperar los datos de contacto del proveedor." },
      { change: "Cartas Gantt e indicadores", result: "Planificación puede comparar fechas con avances y el panel permite filtrar reportes por área." },
      { change: "Soporte y guías del sistema", result: "Los usuarios pueden reportar incidencias en el chat y consultar las guías mediante un asistente de IA." },
      { change: "Autenticación, auditoría y reintentos", result: "El doble factor protege el acceso, la auditoría permite rastrear acciones y los reintentos evitan duplicar operaciones." },
      { change: "Portal de clientes", result: "En las pruebas de contingencia, cada cliente pudo consultar solo sus proyectos asignados. La publicación productiva del portal está pendiente." },
    ],
    technologies: ['React', 'TypeScript', 'TanStack Start', 'PostgreSQL', 'Supabase', 'Cloudflare Workers', 'Workers AI', 'Playwright'],
    image: { file: 'naxos-gestion', alt: 'Pantalla de acceso a la plataforma interna de NAXOS con la faena minera de fondo.', width: 1900, height: 869 },
  },
  {
    id: 'naxos-web',
    category: 'Sitio corporativo · 2026',
    title: 'NAXOS · Web corporativa',
    description: 'Diseñé el recorrido web de la maestranza NAXOS en Pozo Almonte. Quien necesita reparar una tolva o un balde puede conocer las instalaciones, explorar los servicios y solicitar una evaluación para su equipo.',
    problem: "Antes de pedir una evaluación, el cliente necesita saber qué componentes repara la maestranza y qué instalaciones tiene para hacerlo.",
    solution: "Diseñé un sitio que conecta la presentación de servicios con un recorrido de la planta y una solicitud de evaluación.",
    improvements: [
      { change: "Servicios, instalaciones y trabajos", result: "Un visitante puede contrastar su necesidad de fabricación o reparación con los trabajos que presenta NAXOS." },
      { change: "Recorrido controlado por desplazamiento", result: "El visitante puede explorar la entrada, el trabajo en tolva y las instalaciones a su ritmo." },
      { change: "Simulador y solicitud de evaluación", result: "El cliente puede elegir el servicio que necesita y usar esa selección para preparar la solicitud." },
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: { file: 'naxos-web', alt: 'Portada del sitio corporativo de NAXOS con la fachada de la maestranza y el acceso para solicitar una evaluación.', width: 1896, height: 865 },
  },
  {
    id: 'ocean-blue',
    category: 'Comercio electrónico · 2026',
    title: 'Ocean Blue',
    description: 'Construí una tienda de demostración de pescados y mariscos. El recorrido parte de una portada centrada en el producto y continúa hasta un carrito que conserva la selección al volver a la tienda.',
    problem: "El comprador necesita explorar el catálogo y poder retomar su selección si sale de la tienda.",
    solution: "Construí una tienda de demostración con catálogo, carrito persistente y un flujo de compra de prueba.",
    improvements: [
      { change: "Accesos al catálogo", result: "Desde la portada se puede pasar directamente a explorar pescados y mariscos." },
      { change: "Carrito persistente", result: "Al volver a la tienda, los productos seleccionados siguen disponibles para revisar el pedido." },
      { change: "Flujo de compra de prueba", result: "Es posible recorrer y validar los pasos de un pedido en la demostración." },
    ],
    technologies: ['React', 'TypeScript', 'Vinext', 'Tailwind CSS'],
    image: { file: 'ocean-blue', alt: 'Portada de Ocean Blue con pescados y mariscos sobre hielo, botones de compra y acceso al carrito.', width: 1898, height: 863 },
  },
  {
    id: 'bizagi',
    category: 'Modelado de procesos',
    title: 'Modelado de procesos con Bizagi',
    description: 'Desarrollé una skill para convertir la descripción de un proceso empresarial en un modelo BPMN. El análisis identifica quién interviene, qué decisiones cambian el recorrido y cómo se resuelven las excepciones.',
    problem: "Al describir un proceso en texto, pueden quedar ambiguos los responsables, los traspasos entre áreas y las excepciones.",
    solution: "Desarrollé una skill para traducir ese contexto a BPMN y consultar los modelos guardados en Bizagi.",
    improvements: [
      { change: "Actores y responsabilidades", result: "El diagrama identifica quién ejecuta cada actividad y en qué punto interviene otra área." },
      { change: "Decisiones y excepciones", result: "Las rutas alternativas quedan explícitas para revisar qué ocurre cuando una solicitud requiere otro tratamiento." },
      { change: "Consulta local con MCP", result: "Se pueden leer modelos guardados en formatos BPM, DIAG y XPDL para contrastarlos con el análisis." },
    ],
    technologies: ['BPMN', 'Bizagi Modeler', 'Python', 'MCP'],
    image: { file: 'bizagi-bruma', alt: 'Detalle del modelo de Talleres Bruma, caso ficticio. Si Operaciones determina que el servicio es viable, Finanzas calcula las condiciones y Administración envía la cotización. En caso contrario, Administración comunica la inviabilidad.', width: 2400, height: 1240 },
  },
  {
    id: 'it-progress-hub',
    category: 'Aplicación interna',
    title: 'IT Progress Hub',
    description: 'Desarrollé una aplicación para hacer seguimiento al trabajo de un equipo de TI. Cada proyecto reúne sus tareas, los avances registrados y las evidencias que respaldan lo realizado.',
    problem: "El equipo de TI necesita relacionar las tareas con el proyecto, la fecha y la evidencia del avance.",
    solution: "Desarrollé una aplicación interna con seguimiento por proyecto, calendario y permisos por rol.",
    improvements: [
      { change: "Registro de tareas y evidencias", result: "Al revisar una tarea, el equipo puede consultar el avance registrado y el respaldo del trabajo." },
      { change: "Calendario de actividades", result: "El equipo puede ubicar las tareas por fecha además de consultarlas dentro de su proyecto." },
      { change: "Permisos por rol", result: "El acceso a la información se ajusta a las responsabilidades de cada usuario." },
    ],
    technologies: ['React', 'TypeScript', 'Supabase'],
    image: { file: 'it-progress-hub', alt: 'Tablero Kanban de IT Progress Hub con tareas de demostración en las columnas Por hacer, En progreso y Hecho.', width: 1536, height: 900 },
  },
  {
    id: 'serviu',
    category: 'Automatización documental · 2025',
    title: 'SERVIU Iquique',
    description: 'Durante mi práctica profesional desarrollé un flujo para pasar de documentos físicos a registros consultables en una plataforma web. El equipo podía recuperar la información de un escaneo sin transcribir cada dato.',
    problem: "La gestión de documentos físicos exigía ingresar los datos manualmente y dificultaba su búsqueda posterior.",
    solution: "Implementé un flujo con Python y Tesseract OCR para reconocer texto en los escaneos, extraer metadatos y registrarlos en la plataforma web.",
    improvements: [
      { change: "Reconocimiento de texto", result: "El OCR recupera el texto de los escaneos y reduce la transcripción manual." },
      { change: "Registro automatizado", result: "La información extraída pasa al registro digital, lo que reduce el tiempo de ingreso." },
      { change: "Organización por metadatos", result: "El equipo puede localizar la información del documento desde la plataforma." },
    ],
    technologies: ['Python', 'Tesseract OCR', 'Base de datos', 'Plataforma web'],
    image: { file: 'serviu-flujo-final', alt: 'Flujo final de digitalización en SERVIU Iquique. El encargado escanea y revisa los documentos, el jefe de informática confirma el ingreso y puede enviar un vínculo al usuario para su consulta.', width: 1286, height: 632 },
  },
  {
    id: 'polarizados-tarapaca',
    category: 'Desarrollo web',
    title: 'Polarizados Tarapacá',
    description: 'Amplié la plataforma WordPress de la empresa en dos áreas que atienden a públicos distintos. Los visitantes pueden simular polarizados y validar certificados, y el personal administra los certificados desde el sitio.',
    problem: "La plataforma existente necesitaba mejorar la simulación de polarizados e incorporar la consulta y administración de certificados.",
    solution: "Amplié el sitio WordPress con herramientas para los visitantes y una cuenta de administración para el personal.",
    improvements: [
      { change: "Simulación de polarizados", result: "Los visitantes pueden explorar las opciones desde la sección de simulación mejorada." },
      { change: "Validación de certificados", result: "El visitante puede consultar la validez de un certificado desde el sitio." },
      { change: "Administración de certificados", result: "El personal autorizado puede crear registros, corregir sus datos o eliminarlos." },
    ],
    technologies: ['WordPress', 'Base de datos', 'Gestión de usuarios', 'CRUD'],
    image: { file: 'polarizados-tarapaca', alt: 'Portada del simulador de Polarizados Tarapacá con un automóvil y el botón «Comenzar simulación».', width: 1893, height: 736 },
  },
];

export interface ExperienceItem {
  year: string;
  title: string;
  description?: string;
  points: string[];
}

export const experiences: ExperienceItem[] = [
  {
    year: '2026',
    title: 'Desarrollo e integración de sistemas — NAXOS',
    description: 'Desarrollé la plataforma de gestión interna y el sitio web corporativo de la maestranza.',
    points: [
      'Integré el registro de horas y costos con la generación de cotizaciones en PDF.',
      'Conecté compras e inventario e incorporé cartas Gantt para el seguimiento de proyectos.',
      'Desarrollé el recorrido virtual de la maestranza y la solicitud de evaluación por servicio en el sitio corporativo.',
    ],
  },
  {
    year: '2025',
    title: 'Práctica Profesional — SERVIU Iquique',
    description:
      'Desarrollo de automatización para digitalización y gestión documental.',
    points: [
      'Implementación de sistema para convertir documentos físicos a digitales, extracción de metadatos y publicación en plataforma web.',
    ],
  },
  {
    year: '2023 - 2024',
    title: 'Garzón y apoyo en montaje de eventos',
    points: ['Atención al cliente', 'Trabajo en equipo', 'Coordinación logística'],
  },
  {
    year: '2023',
    title: 'Ayudante de construcción',
    points: ['Apoyo operativo', 'Cumplimiento de normas de seguridad'],
  },
  {
    year: '2022',
    title: 'Anfitrión — Happyland Iquique',
    points: ['Atención clientes', 'Apoyo en juegos', 'Manejo de caja'],
  },
  {
    year: '2020',
    title: 'Vendedor — Pescadería Benjamín',
    points: ['Atención al público', 'Ventas', 'Organización de productos'],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status?: string;
}

export const education: EducationItem[] = [
  {
    degree: 'Ingeniería en Informática',
    institution: 'Universidad Santo Tomás',
    location: 'Iquique',
    period: '2022 - 2025',
    status: 'Titulado con Distinción',
  },
  {
    degree: 'Enseñanza Media',
    institution: 'Liceo Samca Arumanti',
    location: 'Iquique',
    period: 'Científico Humanista',
  },
];

export const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Educación', href: '#educacion' },
  { label: 'Contacto', href: '#contacto' },
];

export const socialLinks = {
  github: 'https://github.com/BenjaminJaldin',
  linkedin: 'https://www.linkedin.com/',
  email: 'mailto:ordoizabenjamin@gmail.com',
  whatsapp: 'https://wa.me/56934179749',
};
