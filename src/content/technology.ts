import type { Locale } from './site';

type LocalizedText = Readonly<Record<Locale, string>>;
export type ExperienceLevel = 'primary' | 'complementary';
export type TechnologyCategory = 'frontend' | 'backend' | 'databases' | 'infrastructure' | 'quality' | 'business' | 'data' | 'systems';
export interface Technology {
  readonly name: string;
  readonly level: ExperienceLevel;
  readonly icon?: string;
}
export interface TechnologyGroup {
  readonly id: TechnologyCategory;
  readonly label: LocalizedText;
  readonly description: LocalizedText;
  readonly technologies: readonly Technology[];
}

const primary = (name: string, icon?: string): Technology => ({ name, icon, level: 'primary' });
const complementary = (name: string, icon?: string): Technology => ({ name, icon, level: 'complementary' });

// Owner-confirmed capabilities. Products still being consolidated
// (WordPress, WooCommerce, Shopify, Recurrente) are deliberately excluded.
// Shared entries keep names, experience levels and assets consistent.
const python = primary('Python', 'python');
const go = primary('Go', 'go');
const linux = primary('Linux', 'linux');

export const technologyGroups: readonly TechnologyGroup[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend', es: 'Frontend' },
    description: {
      es: 'Desarrollo y modernización de interfaces web rápidas, accesibles y adaptables a distintos dispositivos.',
      en: 'Building and modernizing fast, accessible web interfaces that adapt to different devices.',
    },
    technologies: [
      primary('Vue.js', 'vuedotjs'), primary('React', 'react'),
      complementary('TypeScript', 'typescript'), complementary('JavaScript', 'javascript'),
      complementary('HTML5', 'html5'), complementary('CSS3', 'css'),
      complementary('Vite', 'vite'), complementary('Tailwind CSS', 'tailwindcss'),
    ],
  },
  {
    id: 'backend',
    label: { en: 'Backend', es: 'Backend' },
    description: {
      es: 'Desarrollo, mantenimiento e integración de servicios que respaldan aplicaciones web y operaciones empresariales.',
      en: 'Developing, maintaining and integrating services that support web applications and business operations.',
    },
    technologies: [
      python, go, primary('FastAPI', 'fastapi'),
      complementary('Node.js', 'nodedotjs'), complementary('Flask', 'flask'),
      complementary('Express.js', 'express'), complementary('REST APIs'),
      complementary('GraphQL', 'graphql'),
    ],
  },
  {
    id: 'databases',
    label: { en: 'Databases', es: 'Bases de datos' },
    description: {
      es: 'Diseño, integración y optimización de sistemas de almacenamiento de datos, considerando la integridad y las necesidades de cada aplicación.',
      en: 'Designing, integrating and optimizing data storage systems with attention to data integrity and each application’s needs.',
    },
    technologies: [
      primary('PostgreSQL', 'postgresql'), primary('Neo4j', 'neo4j'),
      complementary('MySQL', 'mysql'), complementary('MongoDB', 'mongodb'),
      complementary('SQLite', 'sqlite'), complementary('DynamoDB'),
      complementary('Supabase', 'supabase'), complementary('Firebase', 'firebase'),
    ],
  },
  {
    id: 'infrastructure',
    label: { en: 'Cloud & Infrastructure', es: 'Nube e infraestructura' },
    description: {
      es: 'Configuración de entornos, automatización de despliegues y mantenimiento de infraestructura para aplicaciones confiables y reproducibles.',
      en: 'Configuring environments, automating deployments and maintaining infrastructure for reliable applications and reproducible delivery.',
    },
    technologies: [
      primary('AWS'), primary('Docker', 'docker'), linux,
      complementary('Nginx', 'nginx'), complementary('GitHub Actions', 'githubactions'),
      complementary('Cloudflare', 'cloudflare'), complementary('Terraform', 'terraform'),
      complementary('Git', 'git'),
    ],
  },
  {
    id: 'quality',
    label: { en: 'Quality Assurance', es: 'Aseguramiento de calidad' },
    description: {
      es: 'Pruebas funcionales, automatización de escenarios, análisis de rendimiento y detección de errores para mejorar la confiabilidad del software.',
      en: 'Functional testing, scenario automation, performance analysis and defect detection to improve software reliability.',
    },
    technologies: [
      primary('Cypress', 'cypress'), complementary('Playwright'),
      complementary('Vitest', 'vitest'), complementary('Pytest', 'pytest'),
      complementary('Postman', 'postman'), complementary('Lighthouse', 'lighthouse'),
      complementary('Selenium', 'selenium'),
    ],
  },
  {
    id: 'business',
    label: { en: 'Business Systems', es: 'Sistemas de negocio' },
    description: {
      es: 'Integración y modernización de plataformas comerciales, sistemas de inventario, catálogos digitales y herramientas de gestión empresarial.',
      en: 'Integrating and modernizing commercial platforms, inventory systems, digital catalogs and business management tools.',
    },
    technologies: [complementary('Odoo', 'odoo'), complementary('Webhooks')],
  },
  {
    id: 'data',
    label: { en: 'Data & Automation', es: 'Datos y automatización' },
    description: {
      es: 'Automatización de tareas repetitivas, procesamiento de información, generación de reportes y visualización de indicadores empresariales.',
      en: 'Automating repetitive tasks, processing information, generating reports and visualizing business indicators.',
    },
    technologies: [
      python, complementary('Pandas', 'pandas'), complementary('NumPy', 'numpy'),
      complementary('Grafana', 'grafana'), complementary('Excel'),
      complementary('Google Sheets', 'googlesheets'), complementary('Jupyter', 'jupyter'),
    ],
  },
  {
    id: 'systems',
    label: { en: 'Languages & Systems', es: 'Lenguajes y sistemas' },
    description: {
      es: 'Desarrollo de herramientas especializadas, integración con sistemas existentes y soluciones de ingeniería adaptadas a requerimientos técnicos específicos.',
      en: 'Developing specialized tools, integrating existing systems and engineering solutions for specific technical requirements.',
    },
    technologies: [
      linux, python, go, complementary('Rust', 'rust'), complementary('C', 'c'),
      complementary('C++', 'cplusplus'), complementary('Bash', 'gnubash'),
    ],
  },
];

export const experienceLevels = ['primary', 'complementary'] as const;
export const technologyCopy = {
  en: {
    heading: 'The right tools for every project.',
    description: 'We work with modern technologies and existing systems, selecting the tools that best fit your business needs.',
    closing: 'Does your business use other technologies? We can evaluate your current infrastructure and determine how to help without having to replace your existing systems.',
    levels: { primary: 'Primary expertise', complementary: 'Complementary technologies' },
  },
  es: {
    heading: 'Las herramientas adecuadas para cada proyecto.',
    description: 'Trabajamos con tecnologías modernas y sistemas existentes, seleccionando las herramientas que mejor se adaptan a las necesidades de tu negocio.',
    closing: '¿Tu negocio utiliza otras tecnologías? Podemos evaluar tu infraestructura actual y determinar cómo ayudarte sin necesidad de reemplazar tus sistemas existentes.',
    levels: { primary: 'Experiencia principal', complementary: 'Tecnologías complementarias' },
  },
} satisfies Record<Locale, { heading: string; description: string; closing: string; levels: Record<ExperienceLevel, string> }>;
