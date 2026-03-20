import * as fs from 'fs';
import * as path from 'path';

interface ComparisonResult {
  totalMSSQLRecords: number;
  totalPostgresRecords: number;
  matchedRecords: number;
  unmatchedMSSQLRecords: string[];
  unmatchedPostgresRecords: string[];
  errors: string[];
}

export class ComparisonService {
  async compareResults(
    mssqlFileName: string,
    postgresFileName: string,
    outputFileName: string
  ): Promise<void> {
    try {
      // Read MSSQL results
      const mssqlPath = path.join(__dirname, '../output', `${mssqlFileName}.json`);
      const mssqlData = JSON.parse(fs.readFileSync(mssqlPath, 'utf-8'));

      // Read PostgreSQL results
      const postgresPath = path.join(__dirname, '../output', `${postgresFileName}.json`);
      const postgresData = JSON.parse(fs.readFileSync(postgresPath, 'utf-8'));

      // Perform comparison
      const result: ComparisonResult = {
        totalMSSQLRecords: mssqlData.length,
        totalPostgresRecords: postgresData.length,
        matchedRecords: 0,
        unmatchedMSSQLRecords: [],
        unmatchedPostgresRecords: [],
        errors: []
      };

      // Create maps for comparison
      const postgresMap = new Map();
      postgresData.forEach((record: any) => {
        if (record.trip_code) {
          postgresMap.set(record.trip_code, record);
        }
      });

      // Compare MSSQL records with PostgreSQL
      mssqlData.forEach((mssqlRecord: any) => {
        const productCode = mssqlRecord.ProductCode;
        
        if (!productCode) {
          result.errors.push(`MSSQL record missing ProductCode`);
          return;
        }

        const postgresRecord = postgresMap.get(productCode);
        
        if (postgresRecord) {
          result.matchedRecords++;
          postgresMap.delete(productCode); // Remove matched record
        } else {
          result.unmatchedMSSQLRecords.push(productCode);
        }
      });

      // Remaining records in postgresMap are unmatched
      postgresMap.forEach((record, trip_code) => {
        result.unmatchedPostgresRecords.push(trip_code);
      });

      // Save comparison results
      const outputPath = path.join(__dirname, '../output', `${outputFileName}.json`);
      fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));

      // Also create a log file
      this.createLogFile(result);

      console.log(`✅ Comparison completed successfully`);
      console.log(`   Total MSSQL Records: ${result.totalMSSQLRecords}`);
      console.log(`   Total PostgreSQL Records: ${result.totalPostgresRecords}`);
      console.log(`   Matched Records: ${result.matchedRecords}`);
      console.log(`   Unmatched MSSQL Records: ${result.unmatchedMSSQLRecords.length}`);
      console.log(`   Unmatched PostgreSQL Records: ${result.unmatchedPostgresRecords.length}`);
      console.log(`   Errors: ${result.errors.length}`);

    } catch (error) {
      console.error(`❌ Comparison failed:`, error);
      throw error;
    }
  }

  private createLogFile(result: ComparisonResult): void {
    const logPath = path.join(__dirname, '../logs', 'comparison.log');
    
    // Ensure logs directory exists
    const logsDir = path.join(__dirname, '../logs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }

    const timestamp = new Date().toISOString();
    let logContent = `\n========================================\n`;
    logContent += `Comparison Log - ${timestamp}\n`;
    logContent += `========================================\n\n`;
    
    logContent += `SUMMARY:\n`;
    logContent += `- Total MSSQL Records: ${result.totalMSSQLRecords}\n`;
    logContent += `- Total PostgreSQL Records: ${result.totalPostgresRecords}\n`;
    logContent += `- Matched Records: ${result.matchedRecords}\n`;
    logContent += `- Unmatched MSSQL Records: ${result.unmatchedMSSQLRecords.length}\n`;
    logContent += `- Unmatched PostgreSQL Records: ${result.unmatchedPostgresRecords.length}\n`;
    logContent += `- Errors: ${result.errors.length}\n\n`;

    if (result.unmatchedMSSQLRecords.length > 0) {
      logContent += `UNMATCHED MSSQL RECORDS (ProductCode):\n`;
      result.unmatchedMSSQLRecords.forEach(code => {
        logContent += `  - ${code}\n`;
      });
      logContent += `\n`;
    }

    if (result.unmatchedPostgresRecords.length > 0) {
      logContent += `UNMATCHED POSTGRESQL RECORDS (trip_code):\n`;
      result.unmatchedPostgresRecords.forEach(code => {
        logContent += `  - ${code}\n`;
      });
      logContent += `\n`;
    }

    if (result.errors.length > 0) {
      logContent += `ERRORS:\n`;
      result.errors.forEach(error => {
        logContent += `  - ${error}\n`;
      });
      logContent += `\n`;
    }

    // Append to log file
    fs.appendFileSync(logPath, logContent);
    console.log(`✅ Log file updated: ${logPath}`);
  }
}