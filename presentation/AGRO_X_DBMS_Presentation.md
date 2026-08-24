# AGRO-X: Smart Agriculture Management System
## University DBMS Lab Course Project Defense
**Presentation Date:** 22 August 2026
**Technology:** MySQL 8.x (InnoDB), Relational Algebra, Stored Procedures, Triggers

---

### Slide 1: Title & Overview
- **System Name:** AGRO-X Smart Agriculture Management System
- **Domain:** Precision agricultural resource, land, crop, and market price tracking for Bangladesh
- **Target Database:** MySQL 8.x with strict ACID compliance

---

### Slide 2: Relational Cardinality Mapping
1. **1:1 (One-to-One):** `farmers` ↔ `farmer_profiles` (Enforced via `farmer_profiles.farmer_id UNIQUE FOREIGN KEY`)
2. **1:M (One-to-Many):** `farmers` ↔ `farms` (One farmer owns multiple agricultural plots)
3. **1:M (One-to-Many):** `crops` ↔ `crop_prices` (Time-series wholesale market price tracking)
4. **1:M (One-to-Many):** `farms` ↔ `recommendations` (Targeted agronomist advisory records)
5. **M:N (Many-to-Many):** `farms` ↔ `crops` (Resolved via junction table `farm_crops`)

---

### Slide 3: MySQL 8.x Trigger Implementation
- **Name:** `trg_update_harvest_status`
- **Event:** `BEFORE UPDATE ON farm_crops`
- **Logic:** Automatically sets `status = 'Harvested'` whenever `harvest_date` is updated to a non-null date.
- **Viva Defense:** Guarantees business logic integrity at the DBMS engine layer without relying on client-side code.

---

### Slide 4: Stored Procedure Demonstration
- **Name:** `GetFarmerReport(IN p_farmer_id INT)`
- **Logic:** Aggregates 5 tables using `INNER JOIN` and correlated subqueries.
- **Execution:** `CALL GetFarmerReport(1);`
- **Output:** Comprehensive portfolio showing farmer details, plots, active crops, yield metrics, latest wholesale pricing, and expert agronomy advice.
