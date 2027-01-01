# José Castillo · Portafolio

Astro 7, Tailwind CSS 4 y SQL Server. Las rutas / y /en se generan en HTML estático. La foto y las capturas son locales. El texto de la portada y la biografía se edita en src/i18n/ui.ts.

## Desarrollo

Usa Node 22.12 o superior y Bun. Instala con `bun install --frozen-lockfile`. Inicia con `bun run dev --background` y detén el servidor con `bunx astro dev stop`. Ejecuta `bun run check` y `bun run build` antes de publicar dist/.

## Datos

La configuración de este equipo usa PORTFOLIO_SOURCE=sql. Abre el túnel SSH a SQL Server antes de arrancar Astro o compilar. En este PC lo abre %LOCALAPPDATA%\SynapzVault\SQLServer\Conectar.cmd. El cliente solo se conecta a 127.0.0.1 y usa el puerto indicado en PORTFOLIO_SQL_PORT (11433 por defecto). El túnel debe verificar la identidad del servidor porque SQL Server utiliza un certificado autofirmado.

- Base PortfolioJoss. El usuario portfolio_reader solo necesita SELECT en dbo.Projects y dbo.Timeline. Su contraseña está en .env, excluido de Git. Nunca uses variables PUBLIC_ para credenciales.
- Los campos es y en de Projects almacenan las descripciones. tech es una lista JSON. image identifica la ilustración local. Timeline usa una fila por idioma y posición. Edita las tablas con tu cuenta de mantenimiento. Reinicia Astro en desarrollo o vuelve a compilar para reflejar cambios.
- La compilación SQL falla si no puede consultar la base, para evitar publicar información obsoleta. Sin PORTFOLIO_SOURCE o con valor local, se usan los datos de src/data/projects.ts y src/data/timeline.ts. Estos archivos también sirven como datos iniciales y no se actualizan solos.
- Para publicar la versión SQL en alojamiento estático, compila con el túnel activo y publica dist/. Un proveedor que compile desde Git sin acceso al túnel usará los datos locales si no se configura la fuente. No abras el puerto de SQL Server a Internet.

## Inicialización de una base nueva

Solo la primera vez, ejecuta `bun run db:init` con PORTFOLIO_ADMIN_PASSWORD definida temporalmente en el proceso para sa y sin .env previo. Retira esa variable al terminar. El script crea el usuario de lectura con una contraseña aleatoria y genera .env. Si el usuario ya existe, restaura su contraseña de forma privada siguiendo .env.example. Las tablas con datos no se sobrescriben.

La base ya está inicializada en el VPS actual. No hace falta ejecutar db:init para desarrollar.

## Despliegue automático

Cada cambio en main ejecuta .github/workflows/deploy.yml: revisa los tipos, compila con los datos locales de src/data y publica dist/ en josstsx.dev. También se puede lanzar a mano desde la pestaña Actions.

- GitHub no consulta SQL Server. Si editas las tablas, refleja el cambio en src/data/projects.ts o src/data/timeline.ts; si no, el siguiente despliegue publicará los datos locales.
- El servidor se prepara una sola vez con deploy/setup-server.sh. Crea el usuario portafolio-deploy, sin sudo, cuya clave solo permite publicar este sitio.
- La clave privada se guarda en el secreto DEPLOY_SSH_KEY del repositorio. Nunca la agregues a Git.
