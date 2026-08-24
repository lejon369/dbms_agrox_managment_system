-- AGRO-X Triggers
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

