import { ui, defaultLang } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Returns the equivalent path in the other locale, for the ES/EN switcher. */
export function getLocalizedPath(path: string, lang: keyof typeof ui) {
  const clean = path.replace(/^\/en/, '') || '/';
  return lang === defaultLang ? clean : `/en${clean === '/' ? '' : clean}`;
}
