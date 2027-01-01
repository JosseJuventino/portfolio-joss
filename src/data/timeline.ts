export type TimelineIcon =
  | 'work'
  | 'web'
  | 'teaching'
  | 'radio'
  | 'university'
  | 'school'
  | 'learning';

export type TimelineItem = {
  icon: TimelineIcon;
  period: string;
  title: string;
  org: string;
  description: string;
};

export const timeline: Record<'es' | 'en', TimelineItem[]> = {
  es: [
    {
      icon: 'work',
      period: 'Dic 2026 — Actualidad',
      title: 'Programador full-stack',
      org: 'Farmacias Económicas · El Salvador',
      description: 'Trabajo en el desarrollo de software para la operación de la cadena de farmacias.',
    },
    {
      icon: 'work',
      period: 'Abr 2025 — Dic 2026',
      title: 'Desarrollador full-stack',
      org: 'SW Inventa, S.A. de C.V. · San Salvador',
      description:
        'Desarrollé el sitio oficial de Subway El Salvador. Mantuve herramientas de facturación electrónica para las tiendas e integré sus bases de datos de SQL Server con servicios en Node.js y Express. Automaticé despliegues con Docker y CI/CD.',
    },
    {
      icon: 'web',
      period: 'Ago 2024 — Mar 2025',
      title: 'Desarrollador Web',
      org: 'Refuerzo Escolar William Mendoza · Antiguo Cuscatlán',
      description:
        'Construí en un monorepo el sitio en Next.js y TypeScript, el formulario de postulación y la API REST. Migré la plataforma a la segunda versión de la API y automaticé la instalación del servidor y los despliegues.',
    },
    {
      icon: 'teaching',
      period: 'Ago 2024 — Nov 2024',
      title: 'Instructor de Programación de Estructuras Dinámicas',
      org: 'Universidad Centroamericana José Simeón Cañas (UCA)',
      description:
        'Diseño de ejercicios y laboratorios prácticos en C++ sobre estructuras de datos, guiando a estudiantes en recursividad y programación dinámica y promoviendo buenas prácticas de código.',
    },
    {
      icon: 'radio',
      period: 'Mar 2022 — Feb 2023',
      title: 'Desarrollador Web',
      org: 'Radio Paz',
      description:
        'Rediseñé el sitio para agilizar la carga y mejorar la accesibilidad. Desarrollé un panel para que el equipo de la radio pudiera publicar y editar contenidos.',
    },
    {
      icon: 'university',
      period: 'May 2021 — Nov 2027',
      title: 'Ingeniería Informática',
      org: 'Universidad Centroamericana José Simeón Cañas (UCA)',
      description:
        'Curso el último año de la carrera. También impartí laboratorios de estructuras de datos en C++.',
    },
    {
      icon: 'school',
      period: '2019 — 2022',
      title: 'Técnico Vocacional en Desarrollo de Software',
      org: 'Colegio Salarrué',
      description:
        'Formación técnica donde adquirí bases sólidas en algoritmos y lógica computacional.',
    },
    {
      icon: 'learning',
      period: 'En curso',
      title: 'Aprendizaje continuo',
      org: 'DevTalles · Alura Latam',
      description:
        'Vue.js: de cero a experto (DevTalles), HTML5 y CSS3, Java JRE y JDK, y la serie de Lógica de Programación (Alura Latam).',
    },
  ],
  en: [
    {
      icon: 'work',
      period: 'Dec 2026 — Present',
      title: 'Full-stack Developer',
      org: 'Farmacias Económicas · El Salvador',
      description: 'I develop software that supports the pharmacy chain’s operations.',
    },
    {
      icon: 'work',
      period: 'Apr 2025 — Dec 2026',
      title: 'Full-Stack Developer',
      org: 'SW Inventa, S.A. de C.V. · San Salvador',
      description:
        'I built the official Subway El Salvador website. I maintained electronic invoicing tools used daily in stores and connected store databases in SQL Server to Node.js and Express services. I deployed updates with Docker and CI/CD.',
    },
    {
      icon: 'web',
      period: 'Aug 2024 — Mar 2025',
      title: 'Web Developer',
      org: 'Refuerzo Escolar William Mendoza · Antiguo Cuscatlán',
      description:
        'I built the Next.js and TypeScript site, application form and REST API in one monorepo. I migrated the platform to v2 of the API and automated server setup and deployments.',
    },
    {
      icon: 'teaching',
      period: 'Aug 2024 — Nov 2024',
      title: 'Dynamic Structures Programming Instructor',
      org: 'Universidad Centroamericana José Simeón Cañas (UCA)',
      description:
        'Designed exercises and practical labs in C++ for data structures, guiding students through recursion and dynamic programming and promoting good coding practices.',
    },
    {
      icon: 'radio',
      period: 'Mar 2022 — Feb 2023',
      title: 'Web Developer',
      org: 'Radio Paz',
      description:
        'I redesigned the website for faster loading and better accessibility, then built a dashboard so the radio team could publish and edit content.',
    },
    {
      icon: 'university',
      period: 'May 2021 — Nov 2027',
      title: "Bachelor's Degree in Computer Software Engineering",
      org: 'Universidad Centroamericana José Simeón Cañas (UCA)',
      description:
        'I’m in my final year at UCA, where I also taught C++ data structures labs.',
    },
    {
      icon: 'school',
      period: '2019 — 2022',
      title: 'Vocational Technical Degree in Software Development',
      org: 'Colegio Salarrué',
      description:
        'Technical education where I built a solid foundation in algorithms and computational logic.',
    },
    {
      icon: 'learning',
      period: 'Ongoing',
      title: 'Continuous learning',
      org: 'DevTalles · Alura Latam',
      description:
        'Vue.js: From Zero to Expert (DevTalles), HTML5 & CSS3, Java JRE & JDK, and the Programming Logic series (Alura Latam).',
    },
  ],
};
