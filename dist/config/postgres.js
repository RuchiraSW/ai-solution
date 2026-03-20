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
exports.connectPostgres = connectPostgres;
exports.closePostgres = closePostgres;
exports.getPostgresPool = getPostgresPool;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
const path = __importStar(require("path"));
// Load .env from root directory
dotenv_1.default.config({ path: path.resolve(__dirname, '../../.env') });
const config = {
    host: process.env.PG_HOST || 'localhost',
    port: parseInt(process.env.PG_PORT || '5432'),
    database: process.env.PG_DATABASE || 'postgres',
    user: process.env.PG_USER || 'postgres',
    password: process.env.PG_PASSWORD,
    ssl: process.env.PG_SSL === 'true' ? {
        rejectUnauthorized: false,
    } : false,
    sslmode: process.env.PG_SSL_MODE || 'disable',
    application_name: 'data-consistency-testing',
    connectionTimeoutMillis: parseInt(process.env.PG_CONNECTION_TIMEOUT || '30000'),
    idleTimeoutMillis: 30000,
};
// Log connection details (without sensitive info)
console.log('🔧 PostgreSQL Configuration:');
console.log(`   Host: ${config.host}:${config.port}`);
console.log(`   Database: ${config.database}`);
console.log(`   User: ${config.user}`);
console.log(`   Auth Type: ${process.env.PG_AUTH_TYPE || 'password'}`);
console.log(`   SSL: ${config.ssl}`);
console.log(`   SSL Mode: ${config.sslmode}`);
let pool = null;
function connectPostgres() {
    return __awaiter(this, void 0, void 0, function* () {
        if (pool) {
            return pool;
        }
        try {
            pool = new pg_1.Pool(config);
            // Test connection
            const client = yield pool.connect();
            console.log('✅ PostgreSQL Connected Successfully');
            client.release();
            return pool;
        }
        catch (error) {
            console.error('❌ PostgreSQL Connection Failed:', error);
            throw error;
        }
    });
}
function closePostgres() {
    return __awaiter(this, void 0, void 0, function* () {
        if (pool) {
            yield pool.end();
            pool = null;
            console.log('✅ PostgreSQL Connection Closed');
        }
    });
}
function getPostgresPool() {
    if (!pool) {
        throw new Error('PostgreSQL Pool not initialized. Call connectPostgres() first.');
    }
    return pool;
}
