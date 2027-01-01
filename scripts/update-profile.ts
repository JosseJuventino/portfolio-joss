import { connect } from '../src/data/database.ts';
import { timeline } from '../src/data/timeline.ts';

process.loadEnvFile();
const db = await connect('sa', process.env.PORTFOLIO_ADMIN_PASSWORD ?? '',
  Number(process.env.PORTFOLIO_SQL_PORT || 11433));
const tx = db.transaction();
try {
  await tx.begin();
  for (const locale of ['es', 'en'] as const) {
    const [current, previous] = timeline[locale];
    const degree = timeline[locale].find(item => item.icon === 'university')!;
    await tx.request().input('locale', locale).input('current', JSON.stringify(current))
      .input('previous', JSON.stringify(previous)).input('degree', JSON.stringify(degree))
      .query(`
        IF NOT EXISTS (SELECT 1 FROM dbo.Timeline WHERE locale=@locale AND org=JSON_VALUE(@current,'$.org'))
          INSERT dbo.Timeline (locale, position, icon, period, title, org, description)
          SELECT @locale, MIN(position)-1, 'work', JSON_VALUE(@current,'$.period'),
            JSON_VALUE(@current,'$.title'), JSON_VALUE(@current,'$.org'), JSON_VALUE(@current,'$.description')
          FROM dbo.Timeline WHERE locale=@locale;
        UPDATE dbo.Timeline SET period=JSON_VALUE(@previous,'$.period'),
          description=JSON_VALUE(@previous,'$.description')
          WHERE locale=@locale AND org=JSON_VALUE(@previous,'$.org')
          AND period IN (N'Abr 2025 — Actualidad',N'Apr 2025 — Present');
        UPDATE dbo.Timeline SET period=JSON_VALUE(@degree,'$.period'),
          description=JSON_VALUE(@degree,'$.description')
          WHERE locale=@locale AND icon='university' AND period=N'2021 — 2027';
      `);
  }
  await tx.commit();
} catch (error) {
  await tx.rollback();
  throw error;
} finally {
  await db.close();
}
