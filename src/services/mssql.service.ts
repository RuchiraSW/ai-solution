import * as sql from 'mssql';
import { getMSQLPool } from '../config/database';
import * as fs from 'fs';
import * as path from 'path';

export class MSSQLService {
  async executeQuery(queryName: string): Promise<any> {
    try {
      const queryPath = path.join(__dirname, '../data/mssql-queries', `${queryName}.sql`);
      const query = fs.readFileSync(queryPath, 'utf-8');
      
      const pool = getMSQLPool();
      const result = await pool.request().query(query);
      
      console.log(`✅ MSSQL Query '${queryName}' executed successfully`);
      return result.recordset;
    } catch (error) {
      console.error(`❌ MSSQL Query '${queryName}' failed:`, error);
      throw error;
    }
  }

  async saveResults(results: any, fileName: string): Promise<void> {
    const outputPath = path.join(__dirname, '../output', `${fileName}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
    console.log(`✅ Results saved to ${outputPath}`);
  }
}