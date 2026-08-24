-- AGRO-X Sample Data (Bangladesh Context)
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
