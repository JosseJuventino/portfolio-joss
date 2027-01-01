export type Project = {
  title: string;
  image: 'subway' | 'mrx' | 'vivalauca' | 'synapz';
  tech: string[];
  liveUrl: string;
  repoUrl?: string;
  description: Record<'es' | 'en', string>;
};

export const projects: Project[] = [
  {
    title: 'Subway El Salvador',
    image: 'subway',
    tech: ['Next.js', 'React', 'Strapi'],
    liveUrl: 'https://subwayelsalvador.com/',
    description: {
      es: 'Construí el sitio oficial con Next.js y Strapi. Los clientes pueden consultar promociones, explorar el menú y encontrar restaurantes. El equipo actualiza el contenido desde el CMS.',
      en: 'I built the official website with Next.js and Strapi. Customers can browse offers, explore the menu and find restaurants, while the team manages content through the CMS.',
    },
  },
  {
    title: 'Synapz',
    image: 'synapz',
    tech: ['.NET', 'Discord.Net', 'Lavalink'],
    liveUrl: 'https://synapz.josstsx.dev/',
    description: {
      es: 'Creé un bot de música para Discord y un panel web para mi comunidad. El panel muestra las pistas más escuchadas, reúne ofertas de videojuegos y permite copiar comandos sin salir de la página.',
      en: 'I built a Discord music bot and a web dashboard for my community. Members can check the most played tracks, browse game deals and copy bot commands in one place.',
    },
  },
  {
    title: 'MRX Sites',
    image: 'mrx',
    tech: ['Next.js', 'React', 'REST API'],
    liveUrl: 'https://mrxsites.com/es',
    description: {
      es: 'Sitio web de MRX Sites, un centro de investigación clínica en Centroamérica. Sitio multilingüe (ES/EN) desarrollado con Next.js, con contenido administrado a través de una API REST propia.',
      en: 'Website for MRX Sites, a clinical research center in Central America. Multilingual (ES/EN) site built with Next.js, with content managed through a custom REST API.',
    },
  },
  {
    title: 'Vive la UCA',
    image: 'vivalauca',
    tech: ['Flutter', 'Dart', 'ObjectBox'],
    liveUrl: 'https://vivalauca.vercel.app/#download',
    description: {
      es: 'Aplicación móvil para explorar el campus de la Universidad Centroamericana (UCA): rutas y lugares populares, historia del campus e insignias que se ganan al explorar. Desarrollada con Flutter, con una landing de descarga para Android.',
      en: 'Mobile app to explore the Universidad Centroamericana (UCA) campus: popular routes and places, campus history, and badges earned while exploring. Built with Flutter, with a download landing page for Android.',
    },
  },
];
