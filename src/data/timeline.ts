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
      period: 'Abr 2025 — Actualidad',
      title: 'Full-Stack Developer',
      org: 'SW Inventa, S.A. de C.V. · San Salvador',
      description:
        'Desarrollo y optimización de servicios web, integración de APIs y mejora del frontend con React.js. Mantenimiento de sistemas backend escalables con Node.js y Express, con entornos en Docker y despliegues CI/CD.',
    },
    {
      icon: 'web',
      period: 'Ago 2024 — Mar 2025',
      title: 'Desarrollador Web',
      org: 'Refuerzo Escolar William Mendoza · Antiguo Cuscatlán',
      description:
        'Diseño web y consumo de APIs REST, configuración de servidores y automatización de despliegues con pipelines CI/CD. Frontend construido con frameworks modernos de JavaScript y UI responsiva.',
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
        'Rediseño del sitio web con optimización de carga, desarrollo de un panel de administración de contenido y refinamiento de UI/UX enfocado en rendimiento y accesibilidad.',
    },
    {
      icon: 'university',
      period: '2021 — 2027',
      title: 'Ingeniería Informática',
      org: 'Universidad Centroamericana José Simeón Cañas (UCA)',
      description:
        'Formación universitaria en ingeniería de software, adquiriendo conocimientos sólidos en áreas clave de la informática y la tecnología.',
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
      period: 'Apr 2025 — Present',
      title: 'Full-Stack Developer',
      org: 'SW Inventa, S.A. de C.V. · San Salvador',
      description:
        'Development and optimization of web services, API integration, and frontend improvements with React.js. Maintenance of scalable backend systems with Node.js and Express, with Dockerized environments and CI/CD deployments.',
    },
    {
      icon: 'web',
      period: 'Aug 2024 — Mar 2025',
      title: 'Web Developer',
      org: 'Refuerzo Escolar William Mendoza · Antiguo Cuscatlán',
      description:
        'Web design and REST API consumption, server configuration, and deployment automation with CI/CD pipelines. Frontend built with modern JavaScript frameworks and responsive UI.',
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
        'Website redesign with load optimization, development of an admin dashboard for content management, and UI/UX refinement focused on performance and accessibility.',
    },
    {
      icon: 'university',
      period: '2021 — 2027',
      title: "Bachelor's Degree in Computer Software Engineering",
      org: 'Universidad Centroamericana José Simeón Cañas (UCA)',
      description:
        'University education in software engineering, building solid knowledge in key areas of computer science and technology.',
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
