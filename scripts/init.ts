import { randomBytes } from 'node:crypto';
import { existsSync, writeFileSync } from 'node:fs';
import { connect } from '../src/data/database.ts';
import { projects } from '../src/data/projects.ts';
import { timeline } from '../src/data/timeline.ts';

if (existsSync('.env')) process.loadEnvFile();
const port = Number(process.env.PORTFOLIO_SQL_PORT || 11433);
const admin = process.env.PORTFOLIO_ADMIN_PASSWORD;
if (!admin) throw new Error('Set PORTFOLIO_ADMIN_PASSWORD for initialization only.');
const master = await connect('sa', admin, port, 'master');
try {
  await master.request().batch("IF DB_ID('PortfolioJoss') IS NULL CREATE DATABASE PortfolioJoss");
  const login = await master.request().query("SELECT SUSER_ID('portfolio_reader') AS id");
  if (login.recordset[0].id === null) {
    if (existsSync('.env')) throw new Error('Move the existing .env before provisioning a new login.');
    const password = randomBytes(32).toString('hex') + 'Az9!';
    await master.request().batch(`CREATE LOGIN portfolio_reader WITH PASSWORD = '${password}', CHECK_POLICY = ON`);
    writeFileSync('.env', 'PORTFOLIO_SOURCE=sql\nPORTFOLIO_SQL_PORT=' + port +
      '\nPORTFOLIO_SQL_PASSWORD=' + password + '\n', { flag: 'wx', mode: 0o600 });
  }
} finally {
  await master.close();
}

const db = await connect('sa', admin, port);
try {
  const entries = Object.entries(timeline).flatMap(([locale, items]) =>
    items.map((item, position) => ({ ...item, locale, position })));
  await db.request()
    .input('projects', JSON.stringify(projects.map((item, position) => ({ ...item, position }))))
    .input('entries', JSON.stringify(entries))
    .query(`
      SET XACT_ABORT ON;
      BEGIN TRANSACTION;
      IF OBJECT_ID('dbo.Projects', 'U') IS NULL
        CREATE TABLE dbo.Projects (
          image varchar(40) PRIMARY KEY, position int NOT NULL, title nvarchar(150) NOT NULL,
          liveUrl nvarchar(500) NOT NULL, repoUrl nvarchar(500),
          tech nvarchar(max) NOT NULL CHECK (ISJSON(tech) = 1),
          es nvarchar(max) NOT NULL, en nvarchar(max) NOT NULL
        );
      IF OBJECT_ID('dbo.Timeline', 'U') IS NULL
        CREATE TABLE dbo.Timeline (
          locale char(2) NOT NULL CHECK (locale IN ('es','en')), position int NOT NULL,
          icon varchar(30) NOT NULL, period nvarchar(100) NOT NULL, title nvarchar(200) NOT NULL,
          org nvarchar(250) NOT NULL, description nvarchar(max) NOT NULL,
          PRIMARY KEY(locale, position)
        );
      IF NOT EXISTS (SELECT 1 FROM dbo.Projects)
        INSERT dbo.Projects (image, position, title, liveUrl, repoUrl, tech, es, en)
        SELECT image, position, title, liveUrl, repoUrl, tech, es, en
        FROM OPENJSON(@projects) WITH (
          image varchar(40), position int, title nvarchar(150), liveUrl nvarchar(500),
          repoUrl nvarchar(500), tech nvarchar(max) AS JSON,
          es nvarchar(max) '$.description.es', en nvarchar(max) '$.description.en'
        );
      IF NOT EXISTS (SELECT 1 FROM dbo.Timeline)
        INSERT dbo.Timeline (locale, position, icon, period, title, org, description)
        SELECT locale, position, icon, period, title, org, description
        FROM OPENJSON(@entries) WITH (
          locale char(2), position int, icon varchar(30), period nvarchar(100),
          title nvarchar(200), org nvarchar(250), description nvarchar(max)
        );
      IF USER_ID('portfolio_reader') IS NULL CREATE USER portfolio_reader FOR LOGIN portfolio_reader;
      GRANT SELECT ON dbo.Projects TO portfolio_reader;
      GRANT SELECT ON dbo.Timeline TO portfolio_reader;
      COMMIT;
    `);
  console.log('PortfolioJoss ready. Existing content preserved.');
} finally {
  await db.close();
}
