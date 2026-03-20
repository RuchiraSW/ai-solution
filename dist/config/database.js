"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectMSSQL = connectMSSQL;
exports.closeMSSQL = closeMSSQL;
exports.getMSQLPool = getMSQLPool;
const sql = __importStar(require("mssql"));
const dotenv_1 = __importDefault(require("dotenv"));
const path = __importStar(require("path"));
// Load .env from root directory
dotenv_1.default.config({ path: path.resolve(__dirname, '../../.env') });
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
const config = {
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
let pool = null;
function connectMSSQL() {
    return __awaiter(this, void 0, void 0, function* () {
        if (pool && pool.connected) {
            return pool;
        }
        try {
            pool = new sql.ConnectionPool(config);
            yield pool.connect();
            console.log('✅ MSSQL Connected Successfully');
            return pool;
        }
        catch (error) {
            console.error('❌ MSSQL Connection Failed:', error);
            throw error;
        }
    });
}
function closeMSSQL() {
    return __awaiter(this, void 0, void 0, function* () {
        if (pool) {
            yield pool.close();
            pool = null;
            console.log('✅ MSSQL Connection Closed');
        }
    });
}
function getMSQLPool() {
    if (!pool) {
        throw new Error('MSSQL Pool not initialized. Call connectMSSQL() first.');
    }
    return pool;
}
