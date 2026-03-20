"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("./config/database");
const postgres_1 = require("./config/postgres");
const mssql_service_1 = require("./services/mssql.service");
const postgres_service_1 = require("./services/postgres.service");
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            console.log('🚀 Starting Data Consistency Testing...\n');
            // Connect to both databases
            yield (0, database_1.connectMSSQL)();
            yield (0, postgres_1.connectPostgres)();
            const mssqlService = new mssql_service_1.MSSQLService();
            const postgresService = new postgres_service_1.PostgresService();
            // Execute queries
            const queries = [
                '01-top10-products'
            ];
            console.log('\n📊 MSSQL Queries:\n');
            for (const query of queries) {
                console.log(`Running: ${query}`);
                const results = yield mssqlService.executeQuery(query);
                yield mssqlService.saveResults(results, `mssql-${query}`);
            }
            console.log('\n📊 PostgreSQL Queries:\n');
            for (const query of queries) {
                console.log(`Running: ${query}`);
                const results = yield postgresService.executeQuery(query);
                yield postgresService.saveResults(results, `postgres-${query}`);
            }
            console.log('\n✅ All queries completed successfully!');
        }
        catch (error) {
            console.error('❌ Application Error:', error);
        }
        finally {
            yield (0, database_1.closeMSSQL)();
            yield (0, postgres_1.closePostgres)();
        }
    });
}
main();
