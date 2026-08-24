# AGRO-X DBMS Lab Project — Teacher Requirements Verification Report
**Course:** Database Management Systems Lab
**Database Engine:** MySQL 8.x (InnoDB)
**Presentation Date:** 22 August 2026

| # | Requirement | Implementation in AGRO-X | Status |
|---|---|---|---|
| 1 | Cardinality | 1:1, 1:M, and M:N explicitly mapped and verified | VERIFIED |
| 2 | One-to-One | `farmers` ↔ `farmer_profiles` via `farmer_id UNIQUE FK` | VERIFIED |
| 3 | One-to-Many | `farmers` → `farms`, `crops` → `crop_prices`, `farms` → `recommendations` | VERIFIED |
| 4 | Many-to-Many | `farms` (M) ↔ (N) `crops` via `farm_crops` junction table | VERIFIED |
| 5 | Constraints | All PK, FK, UNIQUE, NOT NULL, AUTO_INCREMENT, DEFAULT enforced | VERIFIED |
| 6 | Primary Key | Explicitly declared on all 7 tables | VERIFIED |
| 7 | Foreign Key | Declared with `ON DELETE CASCADE ON UPDATE CASCADE` | VERIFIED |
| 8 | UNIQUE | `phone`, `email`, `farmer_id`, `nid_number`, `crop_name`, composite schedule | VERIFIED |
| 9 | NOT NULL | Enforced on names, contacts, land sizes, locations, prices | VERIFIED |
| 10 | AUTO_INCREMENT | Surrogate key auto-increment on all 7 primary ID fields | VERIFIED |
| 11 | CURRENT_TIMESTAMP | Applied on `created_at`, `recommended_date`, `recorded_at` | VERIFIED |
| 12 | Trigger | `trg_update_harvest_status` (auto-updates status to 'Harvested') | VERIFIED |
| 13 | Stored Procedure | `GetFarmerReport(IN p_farmer_id INT)` multi-table join procedure | VERIFIED |
| 14 | ER Diagram | Vector Crow's Foot diagram included (PNG/SVG/PDF) | VERIFIED |
| 15 | 7 Defined Entities | farmers, farmer_profiles, farms, crops, farm_crops, recommendations, crop_prices | VERIFIED |
| 16 | Defined Attributes | Strict domain types (DECIMAL(10,2), DATE, VARCHAR, ENUM) | VERIFIED |
| 17 | Defined Relationships | Documented parent-child relational mappings | VERIFIED |
| 18 | Proper Cardinality | Crow's foot notation with 1:1, 1:M, M:N badges | VERIFIED |
| 19 | Minimal Frontend | Responsive, clean agricultural dashboard with live evaluation | VERIFIED |
| 20 | Complete SQL Code | Clean MySQL 8.x scripts ready for phpMyAdmin/CLI | VERIFIED |
| 21 | Easy Lab Demonstration | 16 pre-configured lab test queries + slide deck + 1-click ZIP export | VERIFIED |
