# Data Consistency Testing (PAPI-605)

## Overview
This project runs data consistency checks between **MSSQL (Starship/Elements)** and **PostgreSQL (Product API)**. It executes SQL queries on both databases, saves outputs as JSON, and performs automated comparisons to identify data inconsistencies.

## Folder Structure
```
ai-solution/
├── src/
│   ├── config/
│   │   ├── database.ts           # MSSQL connection configuration
│   │   └── postgres.ts           # PostgreSQL connection configuration
│   ├── services/
│   │   ├── mssql.service.ts      # MSSQL query execution service
│   │   ├── postgres.service.ts   # PostgreSQL query execution service
│   │   └── comparison.service.ts # Data comparison service
│   ├── data/
│   │   ├── mssql-queries/        # MSSQL SQL query files
│   │   └── postgres-queries/     # PostgreSQL SQL query files
│   ├── output/                   # Query results (JSON) & comparison reports
│   └── app.ts                    # Main entry point
├── logs/
│   └── comparison.log            # Comparison logs with match/mismatch details
├── requirements/                 # PAPI-605 requirements documentation
├── documents/                    # Source documents (PAPI-605)
├── .env                          # Environment variables (not in repo)
├── .env.example                  # Environment variables template
├── package.json
├── tsconfig.json
└── README.md
```

## Prerequisites
- **Node.js** v18+ (LTS recommended)
- **TypeScript** 5.x
- Access to **MSSQL** (Starship/Elements) database
- Access to **PostgreSQL** (Product API) database

## Installation

1. **Clone the repository** (or navigate to project folder)
   ```bash
   cd "C:\Code\Data consistancy testing results\ai-solution"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Copy `.env.example` to `.env` and fill in your database credentials:
   
   ```env
   # MSSQL Configuration
   MSSQL_SERVER=your-server-name
   MSSQL_PORT=1433
   MSSQL_DATABASE=your-database
   MSSQL_INSTANCE=SQLEXPRESS
   MSSQL_AUTH_TYPE=default
   MSSQL_DOMAIN=your-domain
   MSSQL_USER=your-username
   MSSQL_PASSWORD=your-password
   MSSQL_ENCRYPT=true
   MSSQL_TRUST_CERT=true
   MSSQL_CONNECTION_TIMEOUT=30000
   MSSQL_REQUEST_TIMEOUT=30000

   # PostgreSQL Configuration (Option 1: Connection String)
   PG_CONNECTION_STRING=postgresql://username:password@host:port/database
   
   # PostgreSQL Configuration (Option 2: Individual Parameters)
   PG_HOST=your-host
   PG_PORT=5432
   PG_DATABASE=your-database
   PG_USER=your-username
   PG_PASSWORD=your-password
   PG_SSL=false
   PG_CONNECTION_TIMEOUT=30000
   ```

## Usage

### Run All Tests
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

## Adding New Queries

1. **Create SQL files** in both query folders:
   - `src/data/mssql-queries/your-query.sql`
   - `src/data/postgres-queries/your-query.sql`

2. **Example MSSQL query:**
   ```sql
   -- filepath: src/data/mssql-queries/01-top10-products.sql
   SELECT TOP 100 
       ProductCode,
       ProductName,
       UpdatedDate
   FROM Elements.product
   ORDER BY UpdatedDate ASC;
   ```

3. **Example PostgreSQL query:**
   ```sql
   -- filepath: src/data/postgres-queries/01-top10-products.sql
   SELECT 
       trip_code,
       trip_name,
       updated_at
   FROM trip
   LIMIT 100;
   ```

4. **Update `src/app.ts`** to include your query:
   ```typescript
   const queries = [
     '01-top10-products',
     'your-query'  // Add here (without .sql extension)
   ];
   ```

## Output Files

### Query Results
Located in `src/output/`:
- `mssql-{query-name}.json` - MSSQL query results
- `postgres-{query-name}.json` - PostgreSQL query results
- `comparison-{query-name}.json` - Comparison summary

### Comparison Logs
Located in `logs/comparison.log`:
- Match/mismatch counts
- Unmatched records from both databases
- Error details

## Comparison Logic

The comparison service matches records using:
- **MSSQL:** `ProductCode` field
- **PostgreSQL:** `trip_code` field

**Output includes:**
- Total records from each database
- Matched records count
- Unmatched MSSQL records (ProductCode list)
- Unmatched PostgreSQL records (trip_code list)
- Errors encountered during comparison

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Run in development mode with ts-node |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run compiled JavaScript |

## Project Structure Details

### Configuration Files
- **`src/config/database.ts`** - MSSQL connection with support for instances, domains, and Windows auth
- **`src/config/postgres.ts`** - PostgreSQL connection with support for connection strings and SSL

### Services
- **`mssql.service.ts`** - Executes SQL files from `mssql-queries/` folder
- **`postgres.service.ts`** - Executes SQL files from `postgres-queries/` folder
- **`comparison.service.ts`** - Compares JSON results and generates reports

## Troubleshooting

### MSSQL Connection Issues
- Ensure `MSSQL_TRUST_CERT=true` if using self-signed certificates
- Check if server uses named instances (e.g., `server\SQLEXPRESS`)
- Verify firewall allows port 1433

### PostgreSQL Connection Issues
- For AWS RDS, ensure SSL is properly configured
- Use connection string format if individual parameters fail
- Check if password contains special characters (URL encode them)

### Query Execution Errors
- Verify SQL syntax matches database type (MSSQL vs PostgreSQL)
- Check table/column names match actual schema
- Ensure user has SELECT permissions

## License
Internal use only - Peak Travel (PAPI-605)

## Contact
For questions, contact the development team or refer to JIRA ticket PAPI-605.