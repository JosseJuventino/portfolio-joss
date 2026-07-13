import type { ImageMetadata } from 'astro';
import subway from '../assets/projects/subway.png';
import mrx from '../assets/projects/mrx.png';
import vivalauca from '../assets/projects/vivalauca.png';

export type Project = {
  title: string;
  image: ImageMetadata;
  tech: string[];
  liveUrl: string;
  repoUrl?: string;
  description: Record<'es' | 'en', string>;
};

export const projects: Project[] = [
  {
    title: 'Subway El Salvador',
    image: subway,
    tech: ['Next.js', 'React', 'Strapi'],
    liveUrl: 'https://subwayelsalvador.com/',
    description: {
      es: 'Sitio web oficial de Subway El Salvador, con menú, promociones, buscador de restaurantes y programa de recompensas. Construido con Next.js y un CMS headless para administrar el contenido.',
      en: 'Official Subway El Salvador website, featuring the menu, promotions, a restaurant locator, and the rewards program. Built with Next.js and a headless CMS for content management.',
    },
  },
  {
    title: 'MRX Sites',
    image: mrx,
    tech: ['Next.js', 'React', 'REST API'],
    liveUrl: 'https://mrxsites.com/es',
    description: {
      es: 'Sitio web de MRX Sites, un centro de investigación clínica en Centroamérica. Sitio multilingüe (ES/EN) desarrollado con Next.js, con contenido administrado a través de una API REST propia.',
      en: 'Website for MRX Sites, a clinical research center in Central America. Multilingual (ES/EN) site built with Next.js, with content managed through a custom REST API.',
    },
  },
  {
    title: 'Vive la UCA',
    image: vivalauca,
    tech: ['Flutter', 'Dart', 'ObjectBox'],
    liveUrl: 'https://vivalauca.vercel.app/#download',
    description: {
      es: 'Aplicación móvil para explorar el campus de la Universidad Centroamericana (UCA): rutas y lugares populares, historia del campus e insignias que se ganan al explorar. Desarrollada con Flutter, con una landing de descarga para Android.',
      en: 'Mobile app to explore the Universidad Centroamericana (UCA) campus: popular routes and places, campus history, and badges earned while exploring. Built with Flutter, with a download landing page for Android.',
    },
  },
];
