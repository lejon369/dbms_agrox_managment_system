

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
