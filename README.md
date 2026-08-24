<<<<<<< HEAD
# AGRO-X — Smart Agriculture Management System
### University DBMS Lab Course Project
**Database Technology:** MySQL 8.x (InnoDB Engine)
**Presentation Date:** 22 August 2026

---

## 1. Project Overview
AGRO-X is a robust, normalized relational database management system designed to track farmers, legal identification profiles, distributed agricultural plots (farms), crop varieties, seasonal cultivation cycles, agronomist recommendations, and regional market wholesale price trends in Bangladesh.

---

## 2. Relational Cardinality Summary
- **One-to-One (1:1):** `farmers` ↔ `farmer_profiles` (Enforced via `UNIQUE FOREIGN KEY` on `farmer_profiles.farmer_id`).
- **One-to-Many (1:M):** `farmers` ↔ `farms` (One farmer owns multiple land holdings).
- **One-to-Many (1:M):** `crops` ↔ `crop_prices` (Historical wholesale market logs).
- **One-to-Many (1:M):** `farms` ↔ `recommendations` (Targeted advisory logs).
- **Many-to-Many (M:N):** `farms` ↔ `crops` (Resolved via junction table `farm_crops`).

---

## 3. Database Constraints
- **PRIMARY KEY:** Unique identification on all 7 tables.
- **FOREIGN KEY:** Maintained on all relational links with `ON DELETE CASCADE ON UPDATE CASCADE`.
- **UNIQUE:** Enforced on `farmers.phone`, `farmers.email`, `farmer_profiles.farmer_id`, `farmer_profiles.nid_number`, `crops.crop_name`, and compound `UNIQUE(farm_id, crop_id, planting_date)`.
- **NOT NULL:** Enforced on essential domain attributes.
- **AUTO_INCREMENT:** Sequence generator for all synthetic primary keys.
- **CURRENT_TIMESTAMP:** Auto-audited recording dates.

---

## 4. Advanced MySQL Implementation
- **Trigger:** `trg_update_harvest_status` — Before update on `farm_crops`, automatically transitions `status` to `'Harvested'` when `harvest_date` is populated.
- **Stored Procedure:** `GetFarmerReport(IN p_farmer_id INT)` — Executes multi-table join aggregating farmer identity, land holdings, active crops, yield metrics, latest wholesale pricing, and expert agronomy advice.

---

## 5. How to Import and Run in MySQL
1. Open MySQL CLI or phpMyAdmin.
2. Run:
```sql
SOURCE /path/to/AGRO_X.sql;
```
3. Test stored procedure:
```sql
CALL GetFarmerReport(1);
```
4. Test trigger:
```sql
UPDATE farm_crops SET harvest_date = '2026-08-20' WHERE farm_crop_id = 1;
SELECT * FROM farm_crops WHERE farm_crop_id = 1;
```
=======
# dbms_agrox_managment_system
lab project task
>>>>>>> 36ac9bb5473be71b1df88522a5bbb2ea40ff205c
