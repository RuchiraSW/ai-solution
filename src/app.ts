import { connectMSSQL, closeMSSQL } from './config/database';
import { connectPostgres, closePostgres } from './config/postgres';
import { MSSQLService } from './services/mssql.service';
import { PostgresService } from './services/postgres.service';
import { ComparisonService } from './services/comparison.service';

async function main() {
  try {
    console.log('🚀 Starting Data Consistency Testing...\n');

    // Connect to both databases
    await connectMSSQL();
    await connectPostgres();

    const mssqlService = new MSSQLService();
    const postgresService = new PostgresService();
    const comparisonService = new ComparisonService();

    // Execute queries
    const queries = [
      '01-top10-products'
    ];

    console.log('\n📊 MSSQL Queries:\n');
    for (const query of queries) {
      console.log(`Running: ${query}`);
      const results = await mssqlService.executeQuery(query);
      await mssqlService.saveResults(results, `mssql-${query}`);
    }

    console.log('\n📊 PostgreSQL Queries:\n');
    for (const query of queries) {
      console.log(`Running: ${query}`);
      const results = await postgresService.executeQuery(query);
      await postgresService.saveResults(results, `postgres-${query}`);
    }

    console.log('\n🔍 Comparing Results:\n');
    for (const query of queries) {
      await comparisonService.compareResults(
        `mssql-${query}`,
        `postgres-${query}`,
        `comparison-${query}`
      );
    }

    console.log('\n✅ All operations completed successfully!');

  } catch (error) {
    console.error('❌ Application Error:', error);
  } finally {
    await closeMSSQL();
    await closePostgres();
  }
}

main();