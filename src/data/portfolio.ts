import { projects, type Project } from './projects';
import { timeline, type TimelineItem } from './timeline';
import { connect } from './database';

function safeUrl(value: string) {
  const url = new URL(value);
  if (url.protocol !== 'https:') throw new Error('Project links must use HTTPS');
  return url.href;
}

async function loadPortfolio() {
  const source = import.meta.env.PORTFOLIO_SOURCE || 'local';
  if (source === 'local') return { projects, timeline };
  if (source !== 'sql') throw new Error('Unknown PORTFOLIO_SOURCE');

  const db = await connect('portfolio_reader', import.meta.env.PORTFOLIO_SQL_PASSWORD,
    Number(import.meta.env.PORTFOLIO_SQL_PORT || 11433));
  try {
    const projectRows = await db.request().query(
      'SELECT image, title, liveUrl, repoUrl, tech, es, en FROM dbo.Projects ORDER BY position, image');
    const entries = await db.request().query<TimelineItem & { locale: 'es' | 'en' }>(
      'SELECT locale, icon, period, title, org, description FROM dbo.Timeline ORDER BY locale, position');
    const cards = projectRows.recordset.map((row): Project => {
      const tech: unknown = JSON.parse(row.tech);
      if (!projects.some(p => p.image === row.image)) throw new Error('Unknown project artwork');
      if (!Array.isArray(tech) || !tech.every(item => typeof item === 'string'))
        throw new Error('Invalid project technologies');
      return {
        title: row.title, image: row.image, tech, liveUrl: safeUrl(row.liveUrl),
        repoUrl: row.repoUrl ? safeUrl(row.repoUrl) : undefined,
        description: { es: row.es, en: row.en },
      };
    });
    const history: typeof timeline = { es: [], en: [] };
    for (const { locale, ...entry } of entries.recordset) history[locale].push(entry);
    if (!cards.length || !history.es.length || !history.en.length)
      throw new Error('Incomplete portfolio. Run db:init before building.');
    console.info('[PortfolioJoss] SQL Server · %d projects · %d timeline entries', cards.length, entries.recordset.length);
    return { projects: cards, timeline: history };
  } finally {
    await db.close();
  }
}

// One shared snapshot for both languages. No connection stays open after rendering.
export const portfolio = loadPortfolio();
