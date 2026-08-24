import { TeacherRequirement, DemoQuery } from '../types/dbms';

export const TEACHER_REQUIREMENTS: TeacherRequirement[] = [
  {
    id: 1,
    title: 'Cardinality',
    category: 'Cardinality',
    description: 'Demonstration of precise quantitative relationship mapping between database entities.',
    implementation: 'Full ER mapping with 1:1, 1:M, and M:N cardinalities implemented and verified.',
    status: 'VERIFIED'
  },
  {
    id: 2,
    title: 'One-to-One Relationship (1:1)',
    category: 'Cardinality',
    description: 'Each farmer has at most one profile, and each profile belongs to exactly one farmer.',
    implementation: 'farmers (1) ↔ (1) farmer_profiles enforced via UNIQUE FOREIGN KEY on farmer_profiles.farmer_id.',
    status: 'VERIFIED'
  },
  {
    id: 3,
    title: 'One-to-Many Relationship (1:M)',
    category: 'Cardinality',
    description: 'One farmer owns multiple agricultural farms; each farm belongs to exactly one farmer.',
    implementation: 'farmers (1) ↔ (M) farms (farmer_id FK in farms), crops (1) ↔ (M) crop_prices, farms (1) ↔ (M) recommendations.',
    status: 'VERIFIED'
  },
  {
    id: 4,
    title: 'Many-to-Many Relationship (M:N)',
    category: 'Cardinality',
    description: 'Farms cultivate multiple crops over seasons, and each crop is cultivated across multiple farms.',
    implementation: 'farms (M) ↔ (N) crops via associative junction table farm_crops(farm_crop_id, farm_id FK, crop_id FK).',
    status: 'VERIFIED'
  },
  {
    id: 5,
    title: 'Constraints Enforced',
    category: 'Constraints',
    description: 'Relational data integrity maintained across all 7 tables with standard MySQL integrity checks.',
    implementation: 'Configured across PKs, FKs, UNIQUE, NOT NULL, DEFAULT, and composite integrity rules.',
    status: 'VERIFIED'
  },
  {
    id: 6,
    title: 'PRIMARY KEY',
    category: 'Constraints',
    description: 'Uniquely identifies every tuple in every entity table.',
    implementation: 'Explicitly declared on every table (farmer_id, profile_id, farm_id, crop_id, farm_crop_id, recommendation_id, price_id).',
    status: 'VERIFIED'
  },
  {
    id: 7,
    title: 'FOREIGN KEY',
    category: 'Constraints',
    description: 'Maintains referential integrity with cascading/restrictive delete & update rules.',
    implementation: 'farmer_profiles.farmer_id, farms.farmer_id, farm_crops.farm_id, farm_crops.crop_id, recommendations.farm_id/crop_id, crop_prices.crop_id.',
    status: 'VERIFIED'
  },
  {
    id: 8,
    title: 'UNIQUE Constraints',
    category: 'Constraints',
    description: 'Ensures no duplicate phone numbers, email addresses, NIDs, or duplicate cultivation schedules.',
    implementation: 'farmers.phone, farmers.email, farmer_profiles.farmer_id, farmer_profiles.nid_number, crops.crop_name, UNIQUE(farm_id, crop_id, planting_date).',
    status: 'VERIFIED'
  },
  {
    id: 9,
    title: 'NOT NULL Constraints',
    category: 'Constraints',
    description: 'Prevents omission of mission-critical agricultural and identity values.',
    implementation: 'Enforced on farmer name, phone, NID, land sizes, locations, crop names, market prices, and planting dates.',
    status: 'VERIFIED'
  },
  {
    id: 10,
    title: 'AUTO_INCREMENT',
    category: 'Constraints',
    description: 'Automatic sequential key assignment for surrogate primary keys.',
    implementation: 'Configured on all 7 primary key ID columns in MySQL 8.x DDL.',
    status: 'VERIFIED'
  },
  {
    id: 11,
    title: 'CURRENT_TIMESTAMP / Datetime',
    category: 'Constraints',
    description: 'Automatic timestamp recording for auditing and temporal analysis.',
    implementation: 'DEFAULT CURRENT_TIMESTAMP applied on created_at, recommended_date, and recorded_at fields.',
    status: 'VERIFIED'
  },
  {
    id: 12,
    title: 'MySQL Trigger (trg_update_harvest_status)',
    category: 'Advanced DBMS',
    description: 'Automatically transitions cultivation status to "Harvested" whenever harvest_date is updated with a non-null date.',
    implementation: 'BEFORE UPDATE ON farm_crops: IF NEW.harvest_date IS NOT NULL THEN SET NEW.status = "Harvested"; END IF;',
    status: 'VERIFIED'
  },
  {
    id: 13,
    title: 'Stored Procedure (GetFarmerReport)',
    category: 'Advanced DBMS',
    description: 'Parameter-driven procedural query that produces a consolidated multi-table agricultural intelligence report.',
    implementation: 'CREATE PROCEDURE GetFarmerReport(IN p_farmer_id INT) using 5-table JOINs (farmers, farms, farm_crops, crops, crop_prices).',
    status: 'VERIFIED'
  },
  {
    id: 14,
    title: 'Professional ER Diagram',
    category: 'Design & Model',
    description: 'Visual Crow\'s-Foot notation ER diagram with clear cardinality markers, PK/FK indicators, and crisp layout.',
    implementation: 'Interactive vector rendering with zoom/pan controls, exportable as high-res PNG and PDF for lab submission.',
    status: 'VERIFIED'
  },
  {
    id: 15,
    title: 'Clearly Defined Entities',
    category: 'Design & Model',
    description: '7 normalized tables covering the agricultural domain: farmers, farmer_profiles, farms, crops, farm_crops, recommendations, crop_prices.',
    implementation: 'Normalized to 3NF without transitive dependencies or unnecessary data redundancies.',
    status: 'VERIFIED'
  },
  {
    id: 16,
    title: 'Clearly Defined Attributes',
    category: 'Design & Model',
    description: 'Strict MySQL data types (INT, VARCHAR, DECIMAL(10,2), DATE, DATETIME, TEXT, ENUM).',
    implementation: 'Domain-accurate attributes for agricultural land sizes, yields, seasons, market rates, and NID identification.',
    status: 'VERIFIED'
  },
  {
    id: 17,
    title: 'Clearly Defined Relationships',
    category: 'Design & Model',
    description: 'Transparent entity linking with explicit parent-child relational mappings.',
    implementation: 'Documented relational algebra and foreign key constraints linking farmers to farms, crops, recommendations, and market price logs.',
    status: 'VERIFIED'
  },
  {
    id: 18,
    title: 'Proper Cardinality Display',
    category: 'Design & Model',
    description: 'Unambiguous visual symbols (crow\'s-foot, single line, double line) indicating minimum and maximum participation.',
    implementation: 'Visible on both the interactive UI canvas and the exported ER_Diagram.png / ER_Diagram.pdf.',
    status: 'VERIFIED'
  },
  {
    id: 19,
    title: 'Minimal Working Frontend',
    category: 'Code & Delivery',
    description: 'Clean agricultural-themed dashboard for live lab evaluation without bloated animations or distractions.',
    implementation: 'Responsive dashboard with live table explorer, CRUD operations, query console, trigger tester, and presentation workbench.',
    status: 'VERIFIED'
  },
  {
    id: 20,
    title: 'Complete SQL Source Code',
    category: 'Code & Delivery',
    description: '100% production-ready, clean, well-commented MySQL 8.x script files ready to import directly into phpMyAdmin / MySQL CLI.',
    implementation: 'Separate and all-in-one .sql scripts provided (AGRO_X.sql, schema.sql, sample_data.sql, queries.sql, triggers.sql, procedures.sql).',
    status: 'VERIFIED'
  },
  {
    id: 21,
    title: 'Easy to Demonstrate in Lab (22 Aug 2026)',
    category: 'Code & Delivery',
    description: 'Engineered specifically for university DBMS defense with live 1-click query testing, slide mode, and downloadable project ZIP.',
    implementation: 'Includes presentation slide deck, lab viva Q&A defense prep, and 1-click ZIP package download.',
    status: 'VERIFIED'
  }
];

export const DEMO_QUERIES: DemoQuery[] = [
  {
    id: 1,
    title: '1. Basic SELECT Query',
    category: 'DQL (Data Query)',
    sql: `SELECT farmer_id, name, phone, email, address, created_at
FROM farmers;`,
    explanation: 'Retrieves all registered farmer records from the database.',
    expectedResultDesc: 'List of all 5 registered farmers with contact information.'
  },
  {
    id: 2,
    title: '2. Filtered WHERE Clause',
    category: 'Filtering',
    sql: `SELECT farm_id, farm_name, location, land_size, soil_type
FROM farms
WHERE land_size >= 5.00 AND soil_type LIKE '%Loam%';`,
    explanation: 'Demonstrates multi-condition filtering on numeric and string attributes to find large fertile farms.',
    expectedResultDesc: 'Farms located on Loam soil with land size of 5.00 decimals/acres or greater.'
  },
  {
    id: 3,
    title: '3. Sorting with ORDER BY',
    category: 'Sorting',
    sql: `SELECT crop_id, crop_name, season, average_price
FROM crops
ORDER BY average_price DESC;`,
    explanation: 'Sorts agricultural crops in descending order of their market value per kg.',
    expectedResultDesc: 'Crops ordered from highest average price (Mango at 95.00 Tk) to lowest.'
  },
  {
    id: 4,
    title: '4. Relational INNER JOIN (1:1 Relationship)',
    category: 'Joins',
    sql: `SELECT f.farmer_id, f.name, f.phone, p.nid_number, p.experience_years, p.total_land
FROM farmers f
INNER JOIN farmer_profiles p ON f.farmer_id = p.farmer_id;`,
    explanation: 'Performs an INNER JOIN demonstrating the 1:1 relationship between farmers and their unique verification profiles.',
    expectedResultDesc: 'Combined identity dataset showing each farmer paired with their official NID and experience.'
  },
  {
    id: 5,
    title: '5. Multi-Table JOIN (1:M & M:N Junction)',
    category: 'Joins',
    sql: `SELECT f.name AS farmer_name, fm.farm_name, c.crop_name, fc.planting_date, fc.status, fc.quantity
FROM farmers f
JOIN farms fm ON f.farmer_id = fm.farmer_id
JOIN farm_crops fc ON fm.farm_id = fc.farm_id
JOIN crops c ON fc.crop_id = c.crop_id
WHERE fc.status = 'Growing';`,
    explanation: 'Traverses the 1:M (farmers → farms) and M:N junction (farms → farm_crops → crops) to find actively growing crops.',
    expectedResultDesc: 'Active cultivation records with farmer, farm, crop details, and harvest progress.'
  },
  {
    id: 6,
    title: '6. LEFT OUTER JOIN (Recommendations Audit)',
    category: 'Joins',
    sql: `SELECT fm.farm_id, fm.farm_name, fm.location, r.recommendation_id, r.recommendation_text, r.status AS rec_status
FROM farms fm
LEFT JOIN recommendations r ON fm.farm_id = r.farm_id
ORDER BY fm.farm_id ASC;`,
    explanation: 'Shows all farms regardless of whether they currently have expert agricultural recommendations issued.',
    expectedResultDesc: 'Complete farm roster with recommendation text or NULL if unassigned.'
  },
  {
    id: 7,
    title: '7. Aggregation with GROUP BY & COUNT',
    category: 'Aggregation',
    sql: `SELECT f.farmer_id, f.name AS farmer_name, COUNT(fm.farm_id) AS total_farms, SUM(fm.land_size) AS total_farm_acres
FROM farmers f
LEFT JOIN farms fm ON f.farmer_id = fm.farmer_id
GROUP BY f.farmer_id, f.name;`,
    explanation: 'Groups farms by owner to calculate the total count of farms and aggregate land holding per farmer.',
    expectedResultDesc: 'Summary table showing farm count and sum of acreage for Rahim, Karim, Sumon, Rafiq, Jannatul.'
  },
  {
    id: 8,
    title: '8. Statistical Aggregations (AVG, MIN, MAX, SUM)',
    category: 'Aggregation',
    sql: `SELECT c.crop_name,
       COUNT(cp.price_id) AS price_points_count,
       MIN(cp.price_per_kg) AS min_market_price,
       MAX(cp.price_per_kg) AS max_market_price,
       ROUND(AVG(cp.price_per_kg), 2) AS avg_market_price
FROM crops c
JOIN crop_prices cp ON c.crop_id = cp.crop_id
GROUP BY c.crop_id, c.crop_name;`,
    explanation: 'Calculates price spread statistics across wholesale regional markets for each crop.',
    expectedResultDesc: 'Crop market summary showing minimum, maximum, and average price per kg.'
  },
  {
    id: 9,
    title: '9. Subquery with IN / EXISTS',
    category: 'Subqueries',
    sql: `SELECT farmer_id, name, phone, address
FROM farmers
WHERE farmer_id IN (
    SELECT fm.farmer_id
    FROM farms fm
    JOIN farm_crops fc ON fm.farm_id = fc.farm_id
    JOIN crops c ON fc.crop_id = c.crop_id
    WHERE c.crop_name LIKE '%Mango%' OR c.crop_name LIKE '%Potato%'
);`,
    explanation: 'Executes a nested subquery to identify farmers cultivating high-value commercial crops (Mango or Potato).',
    expectedResultDesc: 'Farmers who currently own plots cultivating Mango or Potato varieties.'
  },
  {
    id: 10,
    title: '10. INSERT Statement with Integrity Verification',
    category: 'DML (Data Manipulation)',
    sql: `INSERT INTO crop_prices (crop_id, market_name, price_per_kg, recorded_at)
VALUES (1, 'Kansat Agro Market, Chapai', 36.20, NOW());`,
    explanation: 'Inserts a new wholesale market price record with foreign key check on crop_id.',
    expectedResultDesc: 'Adds a new price log linked to Crop #1 (Rice).'
  },
  {
    id: 11,
    title: '11. Safe UPDATE Statement',
    category: 'DML (Data Manipulation)',
    sql: `UPDATE crops
SET average_price = 36.50
WHERE crop_id = 1;`,
    explanation: 'Updates the base benchmark price for Rice (BRRI-28).',
    expectedResultDesc: 'Modifies the average_price field of crop_id 1 to 36.50.'
  },
  {
    id: 12,
    title: '12. Safe DELETE Statement with Foreign Key Integrity',
    category: 'DML (Data Manipulation)',
    sql: `DELETE FROM crop_prices
WHERE price_id = 11;`,
    explanation: 'Deletes a specific redundant price snapshot while respecting relational hierarchy.',
    expectedResultDesc: 'Removes the test price snapshot with price_id 11.'
  },
  {
    id: 13,
    title: '13. Many-to-Many Cross-Tabulation Query',
    category: 'Relational Analytics',
    sql: `SELECT c.crop_name, c.season, COUNT(DISTINCT fc.farm_id) AS cultivated_on_farms, SUM(fc.quantity) AS total_yield_kg
FROM crops c
JOIN farm_crops fc ON c.crop_id = fc.crop_id
GROUP BY c.crop_id, c.crop_name, c.season
ORDER BY total_yield_kg DESC;`,
    explanation: 'Analyzes the M:N relationship to report total acreage penetration and expected gross yield per crop.',
    expectedResultDesc: 'Yield leaderboard showing Potato, Rice, Mango, Wheat, Tomato, Onion volumes.'
  },
  {
    id: 14,
    title: '14. Stored Procedure Execution (GetFarmerReport)',
    category: 'Stored Procedure',
    sql: `CALL GetFarmerReport(1);`,
    explanation: 'Invokes the GetFarmerReport(IN p_farmer_id INT) stored procedure to generate Rahim Ahmed\'s multi-farm agricultural portfolio.',
    expectedResultDesc: 'Consolidated report for Farmer #1 with farms, crop plantings, harvest dates, prices, and recommendations.'
  },
  {
    id: 15,
    title: '15. Trigger Demonstration: Setting Harvest Date',
    category: 'Trigger Test',
    sql: `UPDATE farm_crops
SET harvest_date = '2026-08-18'
WHERE farm_crop_id = 1;`,
    explanation: 'Fires trg_update_harvest_status trigger: setting harvest_date automatically converts status to "Harvested".',
    expectedResultDesc: 'farm_crop_id 1 status changes automatically from "Growing" to "Harvested".'
  },
  {
    id: 16,
    title: '16. Trigger Verification: Inspection Query',
    category: 'Trigger Test',
    sql: `SELECT farm_crop_id, farm_id, crop_id, planting_date, harvest_date, status
FROM farm_crops
WHERE farm_crop_id = 1;`,
    explanation: 'Verifies that trg_update_harvest_status executed and updated the status field successfully.',
    expectedResultDesc: 'Shows status = "Harvested" and harvest_date = "2026-08-18".'
  }
];

export const RAW_SQL_SCRIPTS = {
  allInOne: `-- ============================================================================
-- AGRO-X — Smart Agriculture Management System (DBMS Lab Project)
-- Database Engine: MySQL 8.x
-- Target Presentation Date: 22 August 2026
--
-- Features Demonstrated:
--  1. Cardinality (1:1, 1:M, M:N)
--  2. Constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, AUTO_INCREMENT, CURRENT_TIMESTAMP)
--  3. Trigger (trg_update_harvest_status)
--  4. Stored Procedure (GetFarmerReport)
--  5. 7 Normalized Entities with Realistic Bangladesh Sample Data
-- ============================================================================

DROP DATABASE IF EXISTS agro_x_db;
CREATE DATABASE agro_x_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE agro_x_db;

-- ----------------------------------------------------------------------------
-- TABLE 1: farmers (Primary Entity)
-- ----------------------------------------------------------------------------
CREATE TABLE farmers (
    farmer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(100) UNIQUE,
    address VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- TABLE 2: farmer_profiles (Enforces TRUE ONE-TO-ONE Relationship with farmers)
-- Note: farmer_id is UNIQUE and FOREIGN KEY, guaranteeing strict 1:1 mapping
-- ----------------------------------------------------------------------------
CREATE TABLE farmer_profiles (
    profile_id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL UNIQUE,
    nid_number VARCHAR(30) NOT NULL UNIQUE,
    experience_years INT DEFAULT 0,
    total_land DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_profile_farmer FOREIGN KEY (farmer_id)
        REFERENCES farmers(farmer_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- TABLE 3: farms (Enforces ONE-TO-MANY Relationship with farmers)
-- One Farmer -> Many Farms
-- ----------------------------------------------------------------------------
CREATE TABLE farms (
    farm_id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL,
    farm_name VARCHAR(150) NOT NULL,
    location VARCHAR(150) NOT NULL,
    land_size DECIMAL(10,2) NOT NULL,
    soil_type VARCHAR(50) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_farm_farmer FOREIGN KEY (farmer_id)
        REFERENCES farmers(farmer_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- TABLE 4: crops (Master Entity for Agricultural Crops)
-- ----------------------------------------------------------------------------
CREATE TABLE crops (
    crop_id INT AUTO_INCREMENT PRIMARY KEY,
    crop_name VARCHAR(100) NOT NULL UNIQUE,
    season VARCHAR(50) NOT NULL,
    soil_type VARCHAR(50) NOT NULL,
    average_price DECIMAL(10,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- TABLE 5: farm_crops (Associative Junction Table for MANY-TO-MANY Relationship)
-- Farms (M) <---> (N) Crops
-- ----------------------------------------------------------------------------
CREATE TABLE farm_crops (
    farm_crop_id INT AUTO_INCREMENT PRIMARY KEY,
    farm_id INT NOT NULL,
    crop_id INT NOT NULL,
    planting_date DATE NOT NULL,
    harvest_date DATE NULL,
    quantity DECIMAL(10,2) DEFAULT 0.00,
    status ENUM('Planted', 'Growing', 'Harvested', 'Damaged') DEFAULT 'Planted',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_fc_farm FOREIGN KEY (farm_id)
        REFERENCES farms(farm_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_fc_crop FOREIGN KEY (crop_id)
        REFERENCES crops(crop_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT uq_farm_crop_schedule UNIQUE (farm_id, crop_id, planting_date)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- TABLE 6: recommendations (Expert Agronomist Advice for Farms & Crops)
-- ----------------------------------------------------------------------------
CREATE TABLE recommendations (
    recommendation_id INT AUTO_INCREMENT PRIMARY KEY,
    farm_id INT NOT NULL,
    crop_id INT NOT NULL,
    recommendation_text TEXT NOT NULL,
    recommended_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Pending', 'Applied', 'Rejected') DEFAULT 'Pending',
    CONSTRAINT fk_rec_farm FOREIGN KEY (farm_id)
        REFERENCES farms(farm_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_rec_crop FOREIGN KEY (crop_id)
        REFERENCES crops(crop_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- TABLE 7: crop_prices (Wholesale Market Price Snapshots)
-- ----------------------------------------------------------------------------
CREATE TABLE crop_prices (
    price_id INT AUTO_INCREMENT PRIMARY KEY,
    crop_id INT NOT NULL,
    market_name VARCHAR(150) NOT NULL,
    price_per_kg DECIMAL(10,2) NOT NULL,
    recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_price_crop FOREIGN KEY (crop_id)
        REFERENCES crops(crop_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ============================================================================
-- STORED TRIGGER: trg_update_harvest_status
-- Purpose: When a cultivation record is updated and harvest_date is filled,
--          automatically transition status to 'Harvested'.
-- ============================================================================
DELIMITER $$
CREATE TRIGGER trg_update_harvest_status
BEFORE UPDATE ON farm_crops
FOR EACH ROW
BEGIN
    IF NEW.harvest_date IS NOT NULL AND OLD.harvest_date IS NULL THEN
        SET NEW.status = 'Harvested';
    ELSEIF NEW.harvest_date IS NOT NULL AND NEW.status = 'Planted' THEN
        SET NEW.status = 'Harvested';
    END IF;
END$$
DELIMITER ;

-- ============================================================================
-- STORED PROCEDURE: GetFarmerReport
-- Purpose: Returns consolidated agricultural intelligence report for a farmer
-- ============================================================================
DELIMITER $$
CREATE PROCEDURE GetFarmerReport(IN p_farmer_id INT)
BEGIN
    SELECT 
        f.name AS farmer_name,
        f.phone,
        fm.farm_name,
        fm.location AS farm_location,
        fm.land_size,
        fm.soil_type,
        c.crop_name,
        fc.planting_date,
        fc.harvest_date,
        fc.status AS cultivation_status,
        (
            SELECT cp.price_per_kg 
            FROM crop_prices cp 
            WHERE cp.crop_id = c.crop_id 
            ORDER BY cp.recorded_at DESC 
            LIMIT 1
        ) AS latest_crop_price,
        (
            SELECT r.recommendation_text 
            FROM recommendations r 
            WHERE r.farm_id = fm.farm_id AND r.crop_id = c.crop_id 
            ORDER BY r.recommended_date DESC 
            LIMIT 1
        ) AS recommendation
    FROM farmers f
    JOIN farms fm ON f.farmer_id = fm.farmer_id
    JOIN farm_crops fc ON fm.farm_id = fc.farm_id
    JOIN crops c ON fc.crop_id = c.crop_id
    WHERE f.farmer_id = p_farmer_id
    ORDER BY fc.planting_date DESC;
END$$
DELIMITER ;

-- ============================================================================
-- SAMPLE DATA INSERTION (Bangladesh Agricultural Data)
-- ============================================================================

-- 1. Farmers
INSERT INTO farmers (farmer_id, name, phone, email, address, created_at) VALUES
(1, 'Rahim Ahmed', '+8801711223344', 'rahim.ahmed@agrix.bd', 'Village: Shibganj, Post: Kansat, Chapainawabganj', '2026-01-10 08:30:00'),
(2, 'Karim Hasan', '+8801819334455', 'karim.hasan@agrix.bd', 'Village: Paba, Upazila: Godagari, Rajshahi', '2026-01-15 09:15:00'),
(3, 'Sumon Mia', '+8801912445566', 'sumon.mia@agrix.bd', 'Village: Gokul, Upazila: Shibganj, Bogura', '2026-02-01 10:00:00'),
(4, 'Rafiq Islam', '+8801613556677', 'rafiq.islam@agrix.bd', 'Village: Mithapukur, District: Rangpur', '2026-02-12 11:20:00'),
(5, 'Jannatul Ferdous', '+8801514667788', 'jannatul.ferdous@agrix.bd', 'Village: Birganj, District: Dinajpur', '2026-03-05 14:45:00');

-- 2. Farmer Profiles (1:1 Relationship)
INSERT INTO farmer_profiles (profile_id, farmer_id, nid_number, experience_years, total_land, created_at) VALUES
(1, 1, '19857019283748291', 18, 8.50, '2026-01-10 08:35:00'),
(2, 2, '19798029384758392', 22, 12.00, '2026-01-15 09:20:00'),
(3, 3, '19926039485768493', 9, 4.75, '2026-02-01 10:05:00'),
(4, 4, '19885049586778594', 15, 6.20, '2026-02-12 11:25:00'),
(5, 5, '19954059687788695', 7, 5.00, '2026-03-05 14:50:00');

-- 3. Farms (1:M Relationship with Farmers)
INSERT INTO farms (farm_id, farmer_id, farm_name, location, land_size, soil_type, created_at) VALUES
(1, 1, 'Shibganj Mango Orchard', 'Kansat, Chapainawabganj', 4.50, 'Alluvial Loam', '2026-01-11 09:00:00'),
(2, 1, 'Padma Riverside Paddy Field', 'Monakosha, Chapainawabganj', 4.00, 'Clay Loam', '2026-01-11 09:30:00'),
(3, 2, 'Barind Agro Valley', 'Godagari, Rajshahi', 7.00, 'Red Clay', '2026-01-16 10:00:00'),
(4, 2, 'Paba Vegetable Ranch', 'Paba, Rajshahi', 5.00, 'Sandy Loam', '2026-01-16 10:30:00'),
(5, 3, 'Mahasthan High-Yield Farm', 'Shibganj, Bogura', 4.75, 'Silt Loam', '2026-02-02 11:00:00'),
(6, 4, 'Teesta Green Agro Plot', 'Mithapukur, Rangpur', 6.20, 'Sandy Loam', '2026-02-13 12:00:00'),
(7, 5, 'Punarbhaba Golden Acres', 'Birganj, Dinajpur', 5.00, 'Alluvial Silt', '2026-03-06 15:00:00');

-- 4. Crops
INSERT INTO crops (crop_id, crop_name, season, soil_type, average_price) VALUES
(1, 'Rice (Aman/BRRI-28)', 'Kharif-2 / Monsoon', 'Clay Loam', 34.50),
(2, 'Potato (Diamond)', 'Rabi / Winter', 'Sandy Loam', 28.00),
(3, 'Tomato (BARI-8)', 'Winter', 'Silt Loam', 45.00),
(4, 'Wheat (BARI Gom-33)', 'Rabi / Winter', 'Alluvial Loam', 38.00),
(5, 'Onion (Taherpuri)', 'Winter', 'Sandy Loam', 65.00),
(6, 'Mango (Amrapali/Fazli)', 'Summer / Kharif-1', 'Alluvial Loam', 95.00);

-- 5. Farm Crops (M:N Relationship Junction)
INSERT INTO farm_crops (farm_crop_id, farm_id, crop_id, planting_date, harvest_date, quantity, status, created_at) VALUES
(1, 1, 6, '2026-02-15', NULL, 3500.00, 'Growing', '2026-02-15 08:00:00'),
(2, 2, 1, '2026-01-20', '2026-05-18', 5200.00, 'Harvested', '2026-01-20 09:00:00'),
(3, 3, 4, '2025-11-10', '2026-03-25', 4100.00, 'Harvested', '2025-11-10 10:00:00'),
(4, 3, 1, '2026-06-01', NULL, 6000.00, 'Growing', '2026-06-01 07:30:00'),
(5, 4, 3, '2025-12-05', '2026-03-10', 2800.00, 'Harvested', '2025-12-05 08:30:00'),
(6, 4, 5, '2026-01-10', '2026-04-15', 3200.00, 'Harvested', '2026-01-10 11:00:00'),
(7, 5, 2, '2025-11-20', '2026-02-28', 8500.00, 'Harvested', '2025-11-20 09:15:00'),
(8, 5, 3, '2026-03-15', NULL, 3100.00, 'Growing', '2026-03-15 10:00:00'),
(9, 6, 2, '2025-12-01', '2026-03-05', 7200.00, 'Harvested', '2025-12-01 08:45:00'),
(10, 6, 4, '2026-03-20', NULL, 3900.00, 'Planted', '2026-03-20 09:30:00'),
(11, 7, 1, '2026-01-05', '2026-05-12', 5800.00, 'Harvested', '2026-01-05 08:15:00'),
(12, 7, 5, '2026-06-10', NULL, 2600.00, 'Planted', '2026-06-10 11:45:00');

-- 6. Recommendations
INSERT INTO recommendations (recommendation_id, farm_id, crop_id, recommendation_text, recommended_date, status) VALUES
(1, 1, 6, 'Apply potassium nitrate foliar spray before flowering stage to boost Amrapali fruit retention.', '2026-02-18 10:00:00', 'Applied'),
(2, 2, 1, 'Maintain 3-5 cm standing water during panicle initiation; apply urea top-dressing in split doses.', '2026-01-25 11:30:00', 'Applied'),
(3, 3, 4, 'First crown root initiation irrigation needed at 21 days after sowing for BARI Gom-33.', '2025-11-28 09:00:00', 'Applied'),
(4, 4, 3, 'Stake tomato plants with bamboo poles and spray copper oxychloride to prevent early blight.', '2025-12-15 14:00:00', 'Applied'),
(5, 4, 5, 'Withhold irrigation 10-14 days before harvest to enhance curing and storage lifespan of Taherpuri onion.', '2026-03-25 15:30:00', 'Applied'),
(6, 5, 2, 'Earthing up recommended at 35 days; monitor for late blight signs in Bogura winter conditions.', '2025-12-10 10:45:00', 'Applied'),
(7, 6, 2, 'Treat seed tubers with Mancozeb before planting; ensure proper drainage in Rangpur sandy loam.', '2025-11-25 08:30:00', 'Applied'),
(8, 7, 1, 'Apply gypsum and zinc sulphate along with basal fertilizer in Dinajpur alluvial soil.', '2026-01-10 13:15:00', 'Applied'),
(9, 7, 5, 'Prepare raised beds for Kharif onion cultivation to avoid water stagnation.', '2026-06-12 09:00:00', 'Pending');

-- 7. Crop Prices
INSERT INTO crop_prices (price_id, crop_id, market_name, price_per_kg, recorded_at) VALUES
(1, 1, 'Rajshahi Shaheb Bazar', 35.00, '2026-08-01 07:00:00'),
(2, 1, 'Kowran Bazar Wholesale, Dhaka', 37.50, '2026-08-01 06:30:00'),
(3, 2, 'Mahasthangarh Arat, Bogura', 27.50, '2026-08-02 08:00:00'),
(4, 2, 'Kowran Bazar Wholesale, Dhaka', 31.00, '2026-08-02 06:45:00'),
(5, 3, 'Paba Krishi Market, Rajshahi', 44.00, '2026-08-03 07:30:00'),
(6, 3, 'City Wholesale Market, Rangpur', 46.50, '2026-08-03 08:15:00'),
(7, 4, 'Bahadur Bazar, Dinajpur', 39.00, '2026-08-04 09:00:00'),
(8, 5, 'Taherpur Haat, Rajshahi', 62.00, '2026-08-05 07:00:00'),
(9, 5, 'Kowran Bazar Wholesale, Dhaka', 68.00, '2026-08-05 06:15:00'),
(10, 6, 'Kansat Mango Bazar, Chapainawabganj', 92.00, '2026-08-06 08:30:00'),
(11, 6, 'Baneswar Mango Haat, Rajshahi', 96.50, '2026-08-06 09:15:00');
`,

  schema: `-- AGRO-X DDL Schema for MySQL 8.x
CREATE TABLE farmers (
    farmer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(100) UNIQUE,
    address VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE farmer_profiles (
    profile_id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL UNIQUE,
    nid_number VARCHAR(30) NOT NULL UNIQUE,
    experience_years INT DEFAULT 0,
    total_land DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_profile_farmer FOREIGN KEY (farmer_id)
        REFERENCES farmers(farmer_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE farms (
    farm_id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL,
    farm_name VARCHAR(150) NOT NULL,
    location VARCHAR(150) NOT NULL,
    land_size DECIMAL(10,2) NOT NULL,
    soil_type VARCHAR(50) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_farm_farmer FOREIGN KEY (farmer_id)
        REFERENCES farmers(farmer_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE crops (
    crop_id INT AUTO_INCREMENT PRIMARY KEY,
    crop_name VARCHAR(100) NOT NULL UNIQUE,
    season VARCHAR(50) NOT NULL,
    soil_type VARCHAR(50) NOT NULL,
    average_price DECIMAL(10,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB;

CREATE TABLE farm_crops (
    farm_crop_id INT AUTO_INCREMENT PRIMARY KEY,
    farm_id INT NOT NULL,
    crop_id INT NOT NULL,
    planting_date DATE NOT NULL,
    harvest_date DATE NULL,
    quantity DECIMAL(10,2) DEFAULT 0.00,
    status ENUM('Planted', 'Growing', 'Harvested', 'Damaged') DEFAULT 'Planted',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_fc_farm FOREIGN KEY (farm_id) REFERENCES farms(farm_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_fc_crop FOREIGN KEY (crop_id) REFERENCES crops(crop_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT uq_farm_crop_schedule UNIQUE (farm_id, crop_id, planting_date)
) ENGINE=InnoDB;

CREATE TABLE recommendations (
    recommendation_id INT AUTO_INCREMENT PRIMARY KEY,
    farm_id INT NOT NULL,
    crop_id INT NOT NULL,
    recommendation_text TEXT NOT NULL,
    recommended_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Pending', 'Applied', 'Rejected') DEFAULT 'Pending',
    CONSTRAINT fk_rec_farm FOREIGN KEY (farm_id) REFERENCES farms(farm_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_rec_crop FOREIGN KEY (crop_id) REFERENCES crops(crop_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE crop_prices (
    price_id INT AUTO_INCREMENT PRIMARY KEY,
    crop_id INT NOT NULL,
    market_name VARCHAR(150) NOT NULL,
    price_per_kg DECIMAL(10,2) NOT NULL,
    recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_price_crop FOREIGN KEY (crop_id) REFERENCES crops(crop_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;
`,

  triggers: `-- AGRO-X Triggers
DELIMITER $$
CREATE TRIGGER trg_update_harvest_status
BEFORE UPDATE ON farm_crops
FOR EACH ROW
BEGIN
    IF NEW.harvest_date IS NOT NULL AND OLD.harvest_date IS NULL THEN
        SET NEW.status = 'Harvested';
    ELSEIF NEW.harvest_date IS NOT NULL AND NEW.status = 'Planted' THEN
        SET NEW.status = 'Harvested';
    END IF;
END$$
DELIMITER ;

-- ============================================================================
-- TRIGGER TEST PROCEDURE:
-- 1. Check current status of farm_crop_id = 1 (Expected: 'Growing', harvest_date = NULL)
--    SELECT farm_crop_id, harvest_date, status FROM farm_crops WHERE farm_crop_id = 1;
-- 2. Execute UPDATE query setting harvest_date
--    UPDATE farm_crops SET harvest_date = '2026-08-18' WHERE farm_crop_id = 1;
-- 3. Verify status transitioned to 'Harvested' automatically by trigger
--    SELECT farm_crop_id, harvest_date, status FROM farm_crops WHERE farm_crop_id = 1;
-- ============================================================================
`,

  procedures: `-- AGRO-X Stored Procedures
DELIMITER $$
CREATE PROCEDURE GetFarmerReport(IN p_farmer_id INT)
BEGIN
    SELECT 
        f.name AS farmer_name,
        f.phone,
        fm.farm_name,
        fm.location AS farm_location,
        fm.land_size,
        fm.soil_type,
        c.crop_name,
        fc.planting_date,
        fc.harvest_date,
        fc.status AS cultivation_status,
        (
            SELECT cp.price_per_kg 
            FROM crop_prices cp 
            WHERE cp.crop_id = c.crop_id 
            ORDER BY cp.recorded_at DESC 
            LIMIT 1
        ) AS latest_crop_price,
        (
            SELECT r.recommendation_text 
            FROM recommendations r 
            WHERE r.farm_id = fm.farm_id AND r.crop_id = c.crop_id 
            ORDER BY r.recommended_date DESC 
            LIMIT 1
        ) AS recommendation
    FROM farmers f
    JOIN farms fm ON f.farmer_id = fm.farmer_id
    JOIN farm_crops fc ON fm.farm_id = fc.farm_id
    JOIN crops c ON fc.crop_id = c.crop_id
    WHERE f.farmer_id = p_farmer_id
    ORDER BY fc.planting_date DESC;
END$$
DELIMITER ;

-- ============================================================================
-- PROCEDURE TEST:
-- CALL GetFarmerReport(1);
-- CALL GetFarmerReport(2);
-- ============================================================================
`,

  sampleData: `-- AGRO-X Sample Data (Bangladesh Context)
INSERT INTO farmers (farmer_id, name, phone, email, address, created_at) VALUES
(1, 'Rahim Ahmed', '+8801711223344', 'rahim.ahmed@agrix.bd', 'Village: Shibganj, Post: Kansat, Chapainawabganj', '2026-01-10 08:30:00'),
(2, 'Karim Hasan', '+8801819334455', 'karim.hasan@agrix.bd', 'Village: Paba, Upazila: Godagari, Rajshahi', '2026-01-15 09:15:00'),
(3, 'Sumon Mia', '+8801912445566', 'sumon.mia@agrix.bd', 'Village: Gokul, Upazila: Shibganj, Bogura', '2026-02-01 10:00:00'),
(4, 'Rafiq Islam', '+8801613556677', 'rafiq.islam@agrix.bd', 'Village: Mithapukur, District: Rangpur', '2026-02-12 11:20:00'),
(5, 'Jannatul Ferdous', '+8801514667788', 'jannatul.ferdous@agrix.bd', 'Village: Birganj, District: Dinajpur', '2026-03-05 14:45:00');

INSERT INTO farmer_profiles (profile_id, farmer_id, nid_number, experience_years, total_land, created_at) VALUES
(1, 1, '19857019283748291', 18, 8.50, '2026-01-10 08:35:00'),
(2, 2, '19798029384758392', 22, 12.00, '2026-01-15 09:20:00'),
(3, 3, '19926039485768493', 9, 4.75, '2026-02-01 10:05:00'),
(4, 4, '19885049586778594', 15, 6.20, '2026-02-12 11:25:00'),
(5, 5, '19954059687788695', 7, 5.00, '2026-03-05 14:50:00');

INSERT INTO farms (farm_id, farmer_id, farm_name, location, land_size, soil_type, created_at) VALUES
(1, 1, 'Shibganj Mango Orchard', 'Kansat, Chapainawabganj', 4.50, 'Alluvial Loam', '2026-01-11 09:00:00'),
(2, 1, 'Padma Riverside Paddy Field', 'Monakosha, Chapainawabganj', 4.00, 'Clay Loam', '2026-01-11 09:30:00'),
(3, 2, 'Barind Agro Valley', 'Godagari, Rajshahi', 7.00, 'Red Clay', '2026-01-16 10:00:00'),
(4, 2, 'Paba Vegetable Ranch', 'Paba, Rajshahi', 5.00, 'Sandy Loam', '2026-01-16 10:30:00'),
(5, 3, 'Mahasthan High-Yield Farm', 'Shibganj, Bogura', 4.75, 'Silt Loam', '2026-02-02 11:00:00'),
(6, 4, 'Teesta Green Agro Plot', 'Mithapukur, Rangpur', 6.20, 'Sandy Loam', '2026-02-13 12:00:00'),
(7, 5, 'Punarbhaba Golden Acres', 'Birganj, Dinajpur', 5.00, 'Alluvial Silt', '2026-03-06 15:00:00');

INSERT INTO crops (crop_id, crop_name, season, soil_type, average_price) VALUES
(1, 'Rice (Aman/BRRI-28)', 'Kharif-2 / Monsoon', 'Clay Loam', 34.50),
(2, 'Potato (Diamond)', 'Rabi / Winter', 'Sandy Loam', 28.00),
(3, 'Tomato (BARI-8)', 'Winter', 'Silt Loam', 45.00),
(4, 'Wheat (BARI Gom-33)', 'Rabi / Winter', 'Alluvial Loam', 38.00),
(5, 'Onion (Taherpuri)', 'Winter', 'Sandy Loam', 65.00),
(6, 'Mango (Amrapali/Fazli)', 'Summer / Kharif-1', 'Alluvial Loam', 95.00);

INSERT INTO farm_crops (farm_crop_id, farm_id, crop_id, planting_date, harvest_date, quantity, status, created_at) VALUES
(1, 1, 6, '2026-02-15', NULL, 3500.00, 'Growing', '2026-02-15 08:00:00'),
(2, 2, 1, '2026-01-20', '2026-05-18', 5200.00, 'Harvested', '2026-01-20 09:00:00'),
(3, 3, 4, '2025-11-10', '2026-03-25', 4100.00, 'Harvested', '2025-11-10 10:00:00'),
(4, 3, 1, '2026-06-01', NULL, 6000.00, 'Growing', '2026-06-01 07:30:00'),
(5, 4, 3, '2025-12-05', '2026-03-10', 2800.00, 'Harvested', '2025-12-05 08:30:00'),
(6, 4, 5, '2026-01-10', '2026-04-15', 3200.00, 'Harvested', '2026-01-10 11:00:00'),
(7, 5, 2, '2025-11-20', '2026-02-28', 8500.00, 'Harvested', '2025-11-20 09:15:00'),
(8, 5, 3, '2026-03-15', NULL, 3100.00, 'Growing', '2026-03-15 10:00:00'),
(9, 6, 2, '2025-12-01', '2026-03-05', 7200.00, 'Harvested', '2025-12-01 08:45:00'),
(10, 6, 4, '2026-03-20', NULL, 3900.00, 'Planted', '2026-03-20 09:30:00'),
(11, 7, 1, '2026-01-05', '2026-05-12', 5800.00, 'Harvested', '2026-01-05 08:15:00'),
(12, 7, 5, '2026-06-10', NULL, 2600.00, 'Planted', '2026-06-10 11:45:00');

INSERT INTO recommendations (recommendation_id, farm_id, crop_id, recommendation_text, recommended_date, status) VALUES
(1, 1, 6, 'Apply potassium nitrate foliar spray before flowering stage to boost Amrapali fruit retention.', '2026-02-18 10:00:00', 'Applied'),
(2, 2, 1, 'Maintain 3-5 cm standing water during panicle initiation; apply urea top-dressing in split doses.', '2026-01-25 11:30:00', 'Applied'),
(3, 3, 4, 'First crown root initiation irrigation needed at 21 days after sowing for BARI Gom-33.', '2025-11-28 09:00:00', 'Applied'),
(4, 4, 3, 'Stake tomato plants with bamboo poles and spray copper oxychloride to prevent early blight.', '2025-12-15 14:00:00', 'Applied'),
(5, 4, 5, 'Withhold irrigation 10-14 days before harvest to enhance curing and storage lifespan of Taherpuri onion.', '2026-03-25 15:30:00', 'Applied'),
(6, 5, 2, 'Earthing up recommended at 35 days; monitor for late blight signs in Bogura winter conditions.', '2025-12-10 10:45:00', 'Applied'),
(7, 6, 2, 'Treat seed tubers with Mancozeb before planting; ensure proper drainage in Rangpur sandy loam.', '2025-11-25 08:30:00', 'Applied'),
(8, 7, 1, 'Apply gypsum and zinc sulphate along with basal fertilizer in Dinajpur alluvial soil.', '2026-01-10 13:15:00', 'Applied'),
(9, 7, 5, 'Prepare raised beds for Kharif onion cultivation to avoid water stagnation.', '2026-06-12 09:00:00', 'Pending');

INSERT INTO crop_prices (price_id, crop_id, market_name, price_per_kg, recorded_at) VALUES
(1, 1, 'Rajshahi Shaheb Bazar', 35.00, '2026-08-01 07:00:00'),
(2, 1, 'Kowran Bazar Wholesale, Dhaka', 37.50, '2026-08-01 06:30:00'),
(3, 2, 'Mahasthangarh Arat, Bogura', 27.50, '2026-08-02 08:00:00'),
(4, 2, 'Kowran Bazar Wholesale, Dhaka', 31.00, '2026-08-02 06:45:00'),
(5, 3, 'Paba Krishi Market, Rajshahi', 44.00, '2026-08-03 07:30:00'),
(6, 3, 'City Wholesale Market, Rangpur', 46.50, '2026-08-03 08:15:00'),
(7, 4, 'Bahadur Bazar, Dinajpur', 39.00, '2026-08-04 09:00:00'),
(8, 5, 'Taherpur Haat, Rajshahi', 62.00, '2026-08-05 07:00:00'),
(9, 5, 'Kowran Bazar Wholesale, Dhaka', 68.00, '2026-08-05 06:15:00'),
(10, 6, 'Kansat Mango Bazar, Chapainawabganj', 92.00, '2026-08-06 08:30:00'),
(11, 6, 'Baneswar Mango Haat, Rajshahi', 96.50, '2026-08-06 09:15:00');
`,

  queries: `-- 16 Demonstration Queries for AGRO-X DBMS
-- 1. Basic SELECT
SELECT farmer_id, name, phone, email, address, created_at FROM farmers;

-- 2. Filtered WHERE
SELECT farm_id, farm_name, location, land_size, soil_type FROM farms WHERE land_size >= 5.00 AND soil_type LIKE '%Loam%';

-- 3. Sorting ORDER BY
SELECT crop_id, crop_name, season, average_price FROM crops ORDER BY average_price DESC;

-- 4. 1:1 INNER JOIN
SELECT f.farmer_id, f.name, f.phone, p.nid_number, p.experience_years, p.total_land FROM farmers f INNER JOIN farmer_profiles p ON f.farmer_id = p.farmer_id;

-- 5. Multi-Table JOIN (1:M and M:N Junction)
SELECT f.name AS farmer_name, fm.farm_name, c.crop_name, fc.planting_date, fc.status, fc.quantity FROM farmers f JOIN farms fm ON f.farmer_id = fm.farmer_id JOIN farm_crops fc ON fm.farm_id = fc.farm_id JOIN crops c ON fc.crop_id = c.crop_id WHERE fc.status = 'Growing';

-- 6. LEFT JOIN
SELECT fm.farm_id, fm.farm_name, fm.location, r.recommendation_id, r.recommendation_text, r.status AS rec_status FROM farms fm LEFT JOIN recommendations r ON fm.farm_id = r.farm_id ORDER BY fm.farm_id ASC;

-- 7. GROUP BY & COUNT
SELECT f.farmer_id, f.name AS farmer_name, COUNT(fm.farm_id) AS total_farms, SUM(fm.land_size) AS total_farm_acres FROM farmers f LEFT JOIN farms fm ON f.farmer_id = fm.farmer_id GROUP BY f.farmer_id, f.name;

-- 8. Aggregates (MIN, MAX, AVG)
SELECT c.crop_name, COUNT(cp.price_id) AS price_points_count, MIN(cp.price_per_kg) AS min_market_price, MAX(cp.price_per_kg) AS max_market_price, ROUND(AVG(cp.price_per_kg), 2) AS avg_market_price FROM crops c JOIN crop_prices cp ON c.crop_id = cp.crop_id GROUP BY c.crop_id, c.crop_name;

-- 9. Subquery IN
SELECT farmer_id, name, phone, address FROM farmers WHERE farmer_id IN (SELECT fm.farmer_id FROM farms fm JOIN farm_crops fc ON fm.farm_id = fc.farm_id JOIN crops c ON fc.crop_id = c.crop_id WHERE c.crop_name LIKE '%Mango%' OR c.crop_name LIKE '%Potato%');

-- 10. INSERT
INSERT INTO crop_prices (crop_id, market_name, price_per_kg, recorded_at) VALUES (1, 'Kansat Agro Market, Chapai', 36.20, NOW());

-- 11. UPDATE
UPDATE crops SET average_price = 36.50 WHERE crop_id = 1;

-- 12. DELETE
DELETE FROM crop_prices WHERE price_id = 11;

-- 13. M:N Cross Tabulation
SELECT c.crop_name, c.season, COUNT(DISTINCT fc.farm_id) AS cultivated_on_farms, SUM(fc.quantity) AS total_yield_kg FROM crops c JOIN farm_crops fc ON c.crop_id = fc.crop_id GROUP BY c.crop_id, c.crop_name, c.season ORDER BY total_yield_kg DESC;

-- 14. Procedure CALL
CALL GetFarmerReport(1);

-- 15. Trigger Test
UPDATE farm_crops SET harvest_date = '2026-08-18' WHERE farm_crop_id = 1;

-- 16. Trigger Verification
SELECT farm_crop_id, farm_id, crop_id, planting_date, harvest_date, status FROM farm_crops WHERE farm_crop_id = 1;
`,

  readme: `# AGRO-X — Smart Agriculture Management System
### University DBMS Lab Course Project
**Database Technology:** MySQL 8.x (InnoDB Engine)
**Presentation Date:** 22 August 2026

---

## 1. Project Overview
AGRO-X is a robust, normalized relational database management system designed to track farmers, legal identification profiles, distributed agricultural plots (farms), crop varieties, seasonal cultivation cycles, agronomist recommendations, and regional market wholesale price trends in Bangladesh.

---

## 2. Relational Cardinality Summary
- **One-to-One (1:1):** \`farmers\` ↔ \`farmer_profiles\` (Enforced via \`UNIQUE FOREIGN KEY\` on \`farmer_profiles.farmer_id\`).
- **One-to-Many (1:M):** \`farmers\` ↔ \`farms\` (One farmer owns multiple land holdings).
- **One-to-Many (1:M):** \`crops\` ↔ \`crop_prices\` (Historical wholesale market logs).
- **One-to-Many (1:M):** \`farms\` ↔ \`recommendations\` (Targeted advisory logs).
- **Many-to-Many (M:N):** \`farms\` ↔ \`crops\` (Resolved via junction table \`farm_crops\`).

---

## 3. Database Constraints
- **PRIMARY KEY:** Unique identification on all 7 tables.
- **FOREIGN KEY:** Maintained on all relational links with \`ON DELETE CASCADE ON UPDATE CASCADE\`.
- **UNIQUE:** Enforced on \`farmers.phone\`, \`farmers.email\`, \`farmer_profiles.farmer_id\`, \`farmer_profiles.nid_number\`, \`crops.crop_name\`, and compound \`UNIQUE(farm_id, crop_id, planting_date)\`.
- **NOT NULL:** Enforced on essential domain attributes.
- **AUTO_INCREMENT:** Sequence generator for all synthetic primary keys.
- **CURRENT_TIMESTAMP:** Auto-audited recording dates.

---

## 4. Advanced MySQL Implementation
- **Trigger:** \`trg_update_harvest_status\` — Before update on \`farm_crops\`, automatically transitions \`status\` to \`'Harvested'\` when \`harvest_date\` is populated.
- **Stored Procedure:** \`GetFarmerReport(IN p_farmer_id INT)\` — Executes multi-table join aggregating farmer identity, land holdings, active crops, yield metrics, latest wholesale pricing, and expert agronomy advice.

---

## 5. How to Import and Run in MySQL
1. Open MySQL CLI or phpMyAdmin.
2. Run:
\`\`\`sql
SOURCE /path/to/AGRO_X.sql;
\`\`\`
3. Test stored procedure:
\`\`\`sql
CALL GetFarmerReport(1);
\`\`\`
4. Test trigger:
\`\`\`sql
UPDATE farm_crops SET harvest_date = '2026-08-20' WHERE farm_crop_id = 1;
SELECT * FROM farm_crops WHERE farm_crop_id = 1;
\`\`\`
`
};
