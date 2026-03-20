# Test Scope - PAPI-605

## Environment
- **Target**: Production Environment
- **Source System**: Starship/Elements
- **Target System**: Product API Production DB

## Scope Items

### 1. Product Count Validation
- Compare total product count in Starship-published vs Product API
- Identify missing or orphaned products

### 2. Itineraries Verification
- Verify all products have associated itineraries
- Check itinerary data completeness

### 3. Cancellation Policies
- Validate all products have attached cancellation policies
- Verify policy data accuracy

### 4. Related Products
- Map related products between systems
- Verify timestamp updates are current

### 5. Departures & Room Options
- Validate all departures exist in Product API
- Match room options against saleable products

### 6. Pricing Data
- Verify default pricing for all products
- Validate promotional pricing records
- Ensure no pricing gaps

## Out of Scope
- Performance optimization
- System redesign
- Non-production environments (covered separately)