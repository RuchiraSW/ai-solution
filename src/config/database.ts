import * as sql from 'mssql';
import dotenv from 'dotenv';
import * as path from 'path';

// Load .env from root directory
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// const config: sql.config = {
//   server: process.env.MSSQL_SERVER || 'localhost',
//   port: parseInt(process.env.MSSQL_PORT || '1433'),
//   database: process.env.MSSQL_DATABASE || 'master',
//   authentication: {
//     type: (process.env.MSSQL_AUTH_TYPE as any) || 'default',
//     options: {
//       userName: process.env.MSSQL_USER,
//       password: process.env.MSSQL_PASSWORD,
//       domain: process.env.MSSQL_DOMAIN,
//     },
//   },
//   options: {
//     encrypt: process.env.MSSQL_ENCRYPT === 'true',
//     trustServerCertificate: process.env.MSSQL_TRUST_CERT === 'true',
//     enableKeepAlive: true,
//     connectionTimeout: parseInt(process.env.MSSQL_CONNECTION_TIMEOUT || '30000'),
//     requestTimeout: parseInt(process.env.MSSQL_REQUEST_TIMEOUT || '30000'),
//   },
// };

const config: sql.config = {
  server: process.env.MSSQL_SERVER || '',
  database: process.env.MSSQL_DATABASE || '',
  user: process.env.MSSQL_USER || '',
  password: process.env.MSSQL_PASSWORD || '',
  port: parseInt(process.env.MSSQL_PORT || '1433'),
  options: {
    encrypt: process.env.MSSQL_ENCRYPT === 'true',
    trustServerCertificate: true // <-- Add this line
  }
};

// Append instance to server if provided
// if (process.env.MSSQL_INSTANCE) {
//   config.server = `${process.env.MSSQL_SERVER}\\${process.env.MSSQL_INSTANCE}`;
// }

// Log connection details (without sensitive info)
console.log('🔧 MSSQL Configuration:');
console.log(`   Server: ${config.server}:${process.env.MSSQL_PORT}`);
console.log(`   Database: ${config.database}`);
console.log(`   Auth Type: ${process.env.MSSQL_AUTH_TYPE}`);
console.log(`   Domain: ${process.env.MSSQL_DOMAIN || 'none'}`);
console.log(`   Encrypt: ${process.env.MSSQL_ENCRYPT}`);
console.log(`   Trust Cert: ${process.env.MSSQL_TRUST_CERT}`);

let pool: sql.ConnectionPool | null = null;

export async function connectMSSQL(): Promise<sql.ConnectionPool> {
  if (pool && pool.connected) {
    return pool;
  }

  try {
    pool = new sql.ConnectionPool(config);
    await pool.connect();
    console.log('✅ MSSQL Connected Successfully');
    return pool;
  } catch (error) {
    console.error('❌ MSSQL Connection Failed:', error);
    throw error;
  }
}

export async function closeMSSQL(): Promise<void> {
  if (pool) {
    await pool.close();
    pool = null;
    console.log('✅ MSSQL Connection Closed');
  }
}

export function getMSQLPool(): sql.ConnectionPool {
  if (!pool) {
    throw new Error('MSSQL Pool not initialized. Call connectMSSQL() first.');
  }
  return pool;
}