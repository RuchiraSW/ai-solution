# MSSQL Queries - PAPI-605 Data Consistency Testing

## Queries Overview

### 01-product-count.sql
- **Purpose**: Get total product count
- **Output**: Single count value
- **Used for**: Comparison with PostgreSQL

### 02-itineraries.sql
- **Purpose**: Find products missing itineraries
- **Output**: List of product IDs without itineraries
- **Used for**: Data completeness check

### 03-cancellation-policies.sql
- **Purpose**: Find products missing cancellation policies
- **Output**: List of product IDs without policies
- **Used for**: Policy attachment verification

### 04-related-products.sql
- **Purpose**: Get all related products with timestamps
- **Output**: Related products with last update time
- **Used for**: Mapping and timestamp validation

### 05-departures.sql
- **Purpose**: Get all departures linked to products
- **Output**: Departure details with product associations
- **Used for**: Departure-product mapping validation

### 06-pricing.sql
- **Purpose**: Get all pricing records (default & promotional)
- **Output**: Pricing details per product
- **Used for**: Price data completeness check

## Running Queries

```javascript
import { MSSQLService } from './services/mssql.service';

const service = new MSSQLService();
const results = await service.executeQuery('product-count');
```