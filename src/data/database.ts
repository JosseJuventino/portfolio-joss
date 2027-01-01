import sql from 'mssql';

export function connect(user: string, password: string, port: number, database = 'PortfolioJoss') {
  if (!password || !Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error('Invalid SQL Server credentials or port');
  return new sql.ConnectionPool({
    server: '127.0.0.1', port, database, user, password,
    // Loopback only. SSH verifies the remote host before forwarding the connection.
    options: { encrypt: true, trustServerCertificate: true },
    connectionTimeout: 6000,
    requestTimeout: 10000,
    pool: { min: 0, max: 2 },
  }).connect();
}
