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
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  features?: string[];
  technologies: string[];
  results?: string[];
}

export const projects: Project[] = [
  {
    title: 'NAXOS · Plataforma de gestión',
    description: 'Plataforma para conectar compras, inventario, costos y planificación en una empresa metalmecánica. El panel de departamento reúne indicadores, reportes y soporte. El portal de clientes se validó en contingencia.',
    technologies: ['TypeScript', 'PostgreSQL', 'Supabase', 'Cloudflare Workers'],
  },
  {
    title: 'NAXOS · Web corporativa',
    description: 'Sitio para explorar servicios de fabricación y reparación minera. Un recorrido en video acompaña el desplazamiento y permite preparar una cotización por servicio.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Ocean Blue',
    description: 'Tienda de demostración de pescados y mariscos con catálogo, carrito persistente y flujo de compra de prueba.',
    technologies: ['React', 'TypeScript', 'Vinext', 'Tailwind CSS'],
  },
  {
    title: 'Modelado de procesos con Bizagi',
    description: 'Skill para diseñar procesos BPMN con roles, decisiones y excepciones. Un puente MCP local permite consultar modelos guardados en Bizagi.',
    technologies: ['BPMN', 'Bizagi Modeler', 'Python', 'MCP'],
  },
  {
    title: 'IT Progress Hub',
    description: 'Aplicación interna para registrar proyectos, tareas, avances y evidencias, con calendario y permisos por rol.',
    technologies: ['React', 'TypeScript', 'Supabase'],
  },
  {
    title: 'Automatización documental — SERVIU Iquique',
    description:
      'Desarrollo de una solución tecnológica para digitalizar documentos físicos y automatizar el procesamiento de información mediante Python y Tesseract OCR.',
    problem: 'Gestión manual de documentos físicos.',
    solution:
      'Sistema automatizado capaz de extraer información desde documentos escaneados y registrarla en una plataforma web.',
    technologies: ['Python', 'Tesseract OCR', 'Base de datos', 'Plataforma web'],
    results: [
      'Reducción de tiempos manuales',
      'Mejor organización documental',
      'Mayor facilidad de búsqueda',
    ],
  },
  {
    title: 'Modificación y desarrollo web — Polarizados Tarapacá',
    description:
      'Trabajo realizado sobre una plataforma web existente realizando mejoras y nuevas funcionalidades.',
    features: [
      'Mejora sección "Simular polarizados"',
      'Desarrollo módulo "Validar certificados"',
      'Creación de usuario administrador',
      'Gestión de certificados',
      'Crear certificados',
      'Editar certificados',
      'Eliminar certificados',
    ],
    technologies: ['WordPress', 'Base de datos', 'Gestión de usuarios', 'CRUD'],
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
