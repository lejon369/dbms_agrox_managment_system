-- AGRO-X Stored Procedures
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

