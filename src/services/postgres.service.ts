import { Pool } from 'pg';
import { getPostgresPool } from '../config/postgres'; // ✅ go up one level
import * as fs from 'fs';
import * as path from 'path';

export class PostgresService {
  async executeQuery(queryName: string): Promise<any> {
    try {
      const queryPath = path.join(__dirname, '../data/postgres-queries', `${queryName}.sql`);
      const query = fs.readFileSync(queryPath, 'utf-8');
      
      const pool = getPostgresPool();
      const result = await pool.query(query);
      
      console.log(`✅ PostgreSQL Query '${queryName}' executed successfully`);
      return result.rows;
    } catch (error) {
      console.error(`❌ PostgreSQL Query '${queryName}' failed:`, error);
      throw error;
    }
  }

  async saveResults(results: any, fileName: string): Promise<void> {
    const outputPath = path.join(__dirname, '../output', `${fileName}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
    console.log(`✅ Results saved to ${outputPath}`);
  }
}