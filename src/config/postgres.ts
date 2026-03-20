import { Pool } from 'pg';
import dotenv from 'dotenv';
import * as path from 'path';

// Load .env from root directory
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// Check if connection string is provided
const connectionString = process.env.PG_CONNECTION_STRING;

let config: any;

if (connectionString) {
  // Use connection string format: postgresql://[username]:[password]@[host]:[port]/[database]
  config = {
    connectionString: connectionString,
    ssl: process.env.PG_SSL === 'true' ? {
      rejectUnauthorized: false,
    } : false,
    connectionTimeoutMillis: parseInt(process.env.PG_CONNECTION_TIMEOUT || '30000'),
    idleTimeoutMillis: 30000,
  };
  
  console.log('🔧 PostgreSQL Configuration (Connection String):');
  console.log(`   Connection String: ${connectionString.replace(/:[^:@]+@/, ':****@')}`); // Hide password
} else {
  // Use individual parameters
  config = {
    host: process.env.PG_HOST || 'localhost',
    port: parseInt(process.env.PG_PORT || '5432'),
    database: process.env.PG_DATABASE || 'postgres',
    user: process.env.PG_USER || 'postgres',
    password: process.env.PG_PASSWORD,
    ssl: process.env.PG_SSL === 'true' ? {
      rejectUnauthorized: false,
    } : false,
    application_name: 'data-consistency-testing',
    connectionTimeoutMillis: parseInt(process.env.PG_CONNECTION_TIMEOUT || '30000'),
    idleTimeoutMillis: 30000,
  };
  
  console.log('🔧 PostgreSQL Configuration:');
  console.log(`   Host: ${config.host}:${config.port}`);
  console.log(`   Database: ${config.database}`);
  console.log(`   User: ${config.user}`);
  console.log(`   Auth Type: ${process.env.PG_AUTH_TYPE || 'password'}`);
}

console.log(`   SSL: ${config.ssl}`);

let pool: Pool | null = null;

export async function connectPostgres(): Promise<Pool> {
  if (pool) {
    return pool;
  }

  try {
    pool = new Pool(config);
    
    // Test connection
    const client = await pool.connect();
    console.log('✅ PostgreSQL Connected Successfully');
    client.release();
    
    return pool;
  } catch (error) {
    console.error('❌ PostgreSQL Connection Failed:', error);
    throw error;
  }
}

export async function closePostgres(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
    console.log('✅ PostgreSQL Connection Closed');
  }
}

export function getPostgresPool(): Pool {
  if (!pool) {
    throw new Error('PostgreSQL Pool not initialized. Call connectPostgres() first.');
  }
  return pool;
}