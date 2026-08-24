-- AGRO-X DDL Schema for MySQL 8.x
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
