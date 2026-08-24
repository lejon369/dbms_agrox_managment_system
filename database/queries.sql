-- ============================================================================
-- Query #1: 1. Basic SELECT Query (DQL (Data Query))
-- Concept: Retrieves all registered farmer records from the database.
-- ============================================================================
SELECT farmer_id, name, phone, email, address, created_at
FROM farmers;


-- ============================================================================
-- Query #2: 2. Filtered WHERE Clause (Filtering)
-- Concept: Demonstrates multi-condition filtering on numeric and string attributes to find large fertile farms.
-- ============================================================================
SELECT farm_id, farm_name, location, land_size, soil_type
FROM farms
WHERE land_size >= 5.00 AND soil_type LIKE '%Loam%';


-- ============================================================================
-- Query #3: 3. Sorting with ORDER BY (Sorting)
-- Concept: Sorts agricultural crops in descending order of their market value per kg.
-- ============================================================================
SELECT crop_id, crop_name, season, average_price
FROM crops
ORDER BY average_price DESC;


-- ============================================================================
-- Query #4: 4. Relational INNER JOIN (1:1 Relationship) (Joins)
-- Concept: Performs an INNER JOIN demonstrating the 1:1 relationship between farmers and their unique verification profiles.
-- ============================================================================
SELECT f.farmer_id, f.name, f.phone, p.nid_number, p.experience_years, p.total_land
FROM farmers f
INNER JOIN farmer_profiles p ON f.farmer_id = p.farmer_id;


-- ============================================================================
-- Query #5: 5. Multi-Table JOIN (1:M & M:N Junction) (Joins)
-- Concept: Traverses the 1:M (farmers → farms) and M:N junction (farms → farm_crops → crops) to find actively growing crops.
-- ============================================================================
SELECT f.name AS farmer_name, fm.farm_name, c.crop_name, fc.planting_date, fc.status, fc.quantity
FROM farmers f
JOIN farms fm ON f.farmer_id = fm.farmer_id
JOIN farm_crops fc ON fm.farm_id = fc.farm_id
JOIN crops c ON fc.crop_id = c.crop_id
WHERE fc.status = 'Growing';


-- ============================================================================
-- Query #6: 6. LEFT OUTER JOIN (Recommendations Audit) (Joins)
-- Concept: Shows all farms regardless of whether they currently have expert agricultural recommendations issued.
-- ============================================================================
SELECT fm.farm_id, fm.farm_name, fm.location, r.recommendation_id, r.recommendation_text, r.status AS rec_status
FROM farms fm
LEFT JOIN recommendations r ON fm.farm_id = r.farm_id
ORDER BY fm.farm_id ASC;


-- ============================================================================
-- Query #7: 7. Aggregation with GROUP BY & COUNT (Aggregation)
-- Concept: Groups farms by owner to calculate the total count of farms and aggregate land holding per farmer.
-- ============================================================================
SELECT f.farmer_id, f.name AS farmer_name, COUNT(fm.farm_id) AS total_farms, SUM(fm.land_size) AS total_farm_acres
FROM farmers f
LEFT JOIN farms fm ON f.farmer_id = fm.farmer_id
GROUP BY f.farmer_id, f.name;


-- ============================================================================
-- Query #8: 8. Statistical Aggregations (AVG, MIN, MAX, SUM) (Aggregation)
-- Concept: Calculates price spread statistics across wholesale regional markets for each crop.
-- ============================================================================
SELECT c.crop_name,
       COUNT(cp.price_id) AS price_points_count,
       MIN(cp.price_per_kg) AS min_market_price,
       MAX(cp.price_per_kg) AS max_market_price,
       ROUND(AVG(cp.price_per_kg), 2) AS avg_market_price
FROM crops c
JOIN crop_prices cp ON c.crop_id = cp.crop_id
GROUP BY c.crop_id, c.crop_name;


-- ============================================================================
-- Query #9: 9. Subquery with IN / EXISTS (Subqueries)
-- Concept: Executes a nested subquery to identify farmers cultivating high-value commercial crops (Mango or Potato).
-- ============================================================================
SELECT farmer_id, name, phone, address
FROM farmers
WHERE farmer_id IN (
    SELECT fm.farmer_id
    FROM farms fm
    JOIN farm_crops fc ON fm.farm_id = fc.farm_id
    JOIN crops c ON fc.crop_id = c.crop_id
    WHERE c.crop_name LIKE '%Mango%' OR c.crop_name LIKE '%Potato%'
);


-- ============================================================================
-- Query #10: 10. INSERT Statement with Integrity Verification (DML (Data Manipulation))
-- Concept: Inserts a new wholesale market price record with foreign key check on crop_id.
-- ============================================================================
INSERT INTO crop_prices (crop_id, market_name, price_per_kg, recorded_at)
VALUES (1, 'Kansat Agro Market, Chapai', 36.20, NOW());


-- ============================================================================
-- Query #11: 11. Safe UPDATE Statement (DML (Data Manipulation))
-- Concept: Updates the base benchmark price for Rice (BRRI-28).
-- ============================================================================
UPDATE crops
SET average_price = 36.50
WHERE crop_id = 1;


-- ============================================================================
-- Query #12: 12. Safe DELETE Statement with Foreign Key Integrity (DML (Data Manipulation))
-- Concept: Deletes a specific redundant price snapshot while respecting relational hierarchy.
-- ============================================================================
DELETE FROM crop_prices
WHERE price_id = 11;


-- ============================================================================
-- Query #13: 13. Many-to-Many Cross-Tabulation Query (Relational Analytics)
-- Concept: Analyzes the M:N relationship to report total acreage penetration and expected gross yield per crop.
-- ============================================================================
SELECT c.crop_name, c.season, COUNT(DISTINCT fc.farm_id) AS cultivated_on_farms, SUM(fc.quantity) AS total_yield_kg
FROM crops c
JOIN farm_crops fc ON c.crop_id = fc.crop_id
GROUP BY c.crop_id, c.crop_name, c.season
ORDER BY total_yield_kg DESC;


-- ============================================================================
-- Query #14: 14. Stored Procedure Execution (GetFarmerReport) (Stored Procedure)
-- Concept: Invokes the GetFarmerReport(IN p_farmer_id INT) stored procedure to generate Rahim Ahmed's multi-farm agricultural portfolio.
-- ============================================================================
CALL GetFarmerReport(1);


-- ============================================================================
-- Query #15: 15. Trigger Demonstration: Setting Harvest Date (Trigger Test)
-- Concept: Fires trg_update_harvest_status trigger: setting harvest_date automatically converts status to "Harvested".
-- ============================================================================
UPDATE farm_crops
SET harvest_date = '2026-08-18'
WHERE farm_crop_id = 1;


-- ============================================================================
-- Query #16: 16. Trigger Verification: Inspection Query (Trigger Test)
-- Concept: Verifies that trg_update_harvest_status executed and updated the status field successfully.
-- ============================================================================
SELECT farm_crop_id, farm_id, crop_id, planting_date, harvest_date, status
FROM farm_crops
WHERE farm_crop_id = 1;
