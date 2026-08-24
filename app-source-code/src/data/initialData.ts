import { DatabaseState } from '../types/dbms';

export const INITIAL_DATABASE_STATE: DatabaseState = {
  farmers: [
    {
      farmer_id: 1,
      name: 'Rahim Ahmed',
      phone: '+8801711223344',
      email: 'rahim.ahmed@agrix.bd',
      address: 'Village: Shibganj, Post: Kansat, Chapainawabganj',
      created_at: '2026-01-10 08:30:00'
    },
    {
      farmer_id: 2,
      name: 'Karim Hasan',
      phone: '+8801819334455',
      email: 'karim.hasan@agrix.bd',
      address: 'Village: Paba, Upazila: Godagari, Rajshahi',
      created_at: '2026-01-15 09:15:00'
    },
    {
      farmer_id: 3,
      name: 'Sumon Mia',
      phone: '+8801912445566',
      email: 'sumon.mia@agrix.bd',
      address: 'Village: Gokul, Upazila: Shibganj, Bogura',
      created_at: '2026-02-01 10:00:00'
    },
    {
      farmer_id: 4,
      name: 'Rafiq Islam',
      phone: '+8801613556677',
      email: 'rafiq.islam@agrix.bd',
      address: 'Village: Mithapukur, District: Rangpur',
      created_at: '2026-02-12 11:20:00'
    },
    {
      farmer_id: 5,
      name: 'Jannatul Ferdous',
      phone: '+8801514667788',
      email: 'jannatul.ferdous@agrix.bd',
      address: 'Village: Birganj, District: Dinajpur',
      created_at: '2026-03-05 14:45:00'
    }
  ],

  farmer_profiles: [
    {
      profile_id: 1,
      farmer_id: 1,
      nid_number: '19857019283748291',
      experience_years: 18,
      total_land: 8.50,
      created_at: '2026-01-10 08:35:00'
    },
    {
      profile_id: 2,
      farmer_id: 2,
      nid_number: '19798029384758392',
      experience_years: 22,
      total_land: 12.00,
      created_at: '2026-01-15 09:20:00'
    },
    {
      profile_id: 3,
      farmer_id: 3,
      nid_number: '19926039485768493',
      experience_years: 9,
      total_land: 4.75,
      created_at: '2026-02-01 10:05:00'
    },
    {
      profile_id: 4,
      farmer_id: 4,
      nid_number: '19885049586778594',
      experience_years: 15,
      total_land: 6.20,
      created_at: '2026-02-12 11:25:00'
    },
    {
      profile_id: 5,
      farmer_id: 5,
      nid_number: '19954059687788695',
      experience_years: 7,
      total_land: 5.00,
      created_at: '2026-03-05 14:50:00'
    }
  ],

  farms: [
    {
      farm_id: 1,
      farmer_id: 1,
      farm_name: 'Shibganj Mango Orchard',
      location: 'Kansat, Chapainawabganj',
      land_size: 4.50,
      soil_type: 'Alluvial Loam',
      created_at: '2026-01-11 09:00:00'
    },
    {
      farm_id: 2,
      farmer_id: 1,
      farm_name: 'Padma Riverside Paddy Field',
      location: 'Monakosha, Chapainawabganj',
      land_size: 4.00,
      soil_type: 'Clay Loam',
      created_at: '2026-01-11 09:30:00'
    },
    {
      farm_id: 3,
      farmer_id: 2,
      farm_name: 'Barind Agro Valley',
      location: 'Godagari, Rajshahi',
      land_size: 7.00,
      soil_type: 'Red Clay',
      created_at: '2026-01-16 10:00:00'
    },
    {
      farm_id: 4,
      farmer_id: 2,
      farm_name: 'Paba Vegetable Ranch',
      location: 'Paba, Rajshahi',
      land_size: 5.00,
      soil_type: 'Sandy Loam',
      created_at: '2026-01-16 10:30:00'
    },
    {
      farm_id: 5,
      farmer_id: 3,
      farm_name: 'Mahasthan High-Yield Farm',
      location: 'Shibganj, Bogura',
      land_size: 4.75,
      soil_type: 'Silt Loam',
      created_at: '2026-02-02 11:00:00'
    },
    {
      farm_id: 6,
      farmer_id: 4,
      farm_name: 'Teesta Green Agro Plot',
      location: 'Mithapukur, Rangpur',
      land_size: 6.20,
      soil_type: 'Sandy Loam',
      created_at: '2026-02-13 12:00:00'
    },
    {
      farm_id: 7,
      farmer_id: 5,
      farm_name: 'Punarbhaba Golden Acres',
      location: 'Birganj, Dinajpur',
      land_size: 5.00,
      soil_type: 'Alluvial Silt',
      created_at: '2026-03-06 15:00:00'
    }
  ],

  crops: [
    {
      crop_id: 1,
      crop_name: 'Rice (Aman/BRRI-28)',
      season: 'Kharif-2 / Monsoon',
      soil_type: 'Clay Loam',
      average_price: 34.50
    },
    {
      crop_id: 2,
      crop_name: 'Potato (Diamond)',
      season: 'Rabi / Winter',
      soil_type: 'Sandy Loam',
      average_price: 28.00
    },
    {
      crop_id: 3,
      crop_name: 'Tomato (BARI-8)',
      season: 'Winter',
      soil_type: 'Silt Loam',
      average_price: 45.00
    },
    {
      crop_id: 4,
      crop_name: 'Wheat (BARI Gom-33)',
      season: 'Rabi / Winter',
      soil_type: 'Alluvial Loam',
      average_price: 38.00
    },
    {
      crop_id: 5,
      crop_name: 'Onion (Taherpuri)',
      season: 'Winter',
      soil_type: 'Sandy Loam',
      average_price: 65.00
    },
    {
      crop_id: 6,
      crop_name: 'Mango (Amrapali/Fazli)',
      season: 'Summer / Kharif-1',
      soil_type: 'Alluvial Loam',
      average_price: 95.00
    }
  ],

  farm_crops: [
    {
      farm_crop_id: 1,
      farm_id: 1,
      crop_id: 6,
      planting_date: '2026-02-15',
      harvest_date: null,
      quantity: 3500.00,
      status: 'Growing',
      created_at: '2026-02-15 08:00:00'
    },
    {
      farm_crop_id: 2,
      farm_id: 2,
      crop_id: 1,
      planting_date: '2026-01-20',
      harvest_date: '2026-05-18',
      quantity: 5200.00,
      status: 'Harvested',
      created_at: '2026-01-20 09:00:00'
    },
    {
      farm_crop_id: 3,
      farm_id: 3,
      crop_id: 4,
      planting_date: '2025-11-10',
      harvest_date: '2026-03-25',
      quantity: 4100.00,
      status: 'Harvested',
      created_at: '2025-11-10 10:00:00'
    },
    {
      farm_crop_id: 4,
      farm_id: 3,
      crop_id: 1,
      planting_date: '2026-06-01',
      harvest_date: null,
      quantity: 6000.00,
      status: 'Growing',
      created_at: '2026-06-01 07:30:00'
    },
    {
      farm_crop_id: 5,
      farm_id: 4,
      crop_id: 3,
      planting_date: '2025-12-05',
      harvest_date: '2026-03-10',
      quantity: 2800.00,
      status: 'Harvested',
      created_at: '2025-12-05 08:30:00'
    },
    {
      farm_crop_id: 6,
      farm_id: 4,
      crop_id: 5,
      planting_date: '2026-01-10',
      harvest_date: '2026-04-15',
      quantity: 3200.00,
      status: 'Harvested',
      created_at: '2026-01-10 11:00:00'
    },
    {
      farm_crop_id: 7,
      farm_id: 5,
      crop_id: 2,
      planting_date: '2025-11-20',
      harvest_date: '2026-02-28',
      quantity: 8500.00,
      status: 'Harvested',
      created_at: '2025-11-20 09:15:00'
    },
    {
      farm_crop_id: 8,
      farm_id: 5,
      crop_id: 3,
      planting_date: '2026-03-15',
      harvest_date: null,
      quantity: 3100.00,
      status: 'Growing',
      created_at: '2026-03-15 10:00:00'
    },
    {
      farm_crop_id: 9,
      farm_id: 6,
      crop_id: 2,
      planting_date: '2025-12-01',
      harvest_date: '2026-03-05',
      quantity: 7200.00,
      status: 'Harvested',
      created_at: '2025-12-01 08:45:00'
    },
    {
      farm_crop_id: 10,
      farm_id: 6,
      crop_id: 4,
      planting_date: '2026-03-20',
      harvest_date: null,
      quantity: 3900.00,
      status: 'Planted',
      created_at: '2026-03-20 09:30:00'
    },
    {
      farm_crop_id: 11,
      farm_id: 7,
      crop_id: 1,
      planting_date: '2026-01-05',
      harvest_date: '2026-05-12',
      quantity: 5800.00,
      status: 'Harvested',
      created_at: '2026-01-05 08:15:00'
    },
    {
      farm_crop_id: 12,
      farm_id: 7,
      crop_id: 5,
      planting_date: '2026-06-10',
      harvest_date: null,
      quantity: 2600.00,
      status: 'Planted',
      created_at: '2026-06-10 11:45:00'
    }
  ],

  recommendations: [
    {
      recommendation_id: 1,
      farm_id: 1,
      crop_id: 6,
      recommendation_text: 'Apply potassium nitrate foliar spray before flowering stage to boost Amrapali fruit retention.',
      recommended_date: '2026-02-18 10:00:00',
      status: 'Applied'
    },
    {
      recommendation_id: 2,
      farm_id: 2,
      crop_id: 1,
      recommendation_text: 'Maintain 3-5 cm standing water during panicle initiation; apply urea top-dressing in split doses.',
      recommended_date: '2026-01-25 11:30:00',
      status: 'Applied'
    },
    {
      recommendation_id: 3,
      farm_id: 3,
      crop_id: 4,
      recommendation_text: 'First crown root initiation irrigation needed at 21 days after sowing for BARI Gom-33.',
      recommended_date: '2025-11-28 09:00:00',
      status: 'Applied'
    },
    {
      recommendation_id: 4,
      farm_id: 4,
      crop_id: 3,
      recommendation_text: 'Stake tomato plants with bamboo poles and spray copper oxychloride to prevent early blight.',
      recommended_date: '2025-12-15 14:00:00',
      status: 'Applied'
    },
    {
      recommendation_id: 5,
      farm_id: 4,
      crop_id: 5,
      recommendation_text: 'Withhold irrigation 10-14 days before harvest to enhance curing and storage lifespan of Taherpuri onion.',
      recommended_date: '2026-03-25 15:30:00',
      status: 'Applied'
    },
    {
      recommendation_id: 6,
      farm_id: 5,
      crop_id: 2,
      recommendation_text: 'Earthing up recommended at 35 days; monitor for late blight signs in Bogura winter conditions.',
      recommended_date: '2025-12-10 10:45:00',
      status: 'Applied'
    },
    {
      recommendation_id: 7,
      farm_id: 6,
      crop_id: 2,
      recommendation_text: 'Treat seed tubers with Mancozeb before planting; ensure proper drainage in Rangpur sandy loam.',
      recommended_date: '2025-11-25 08:30:00',
      status: 'Applied'
    },
    {
      recommendation_id: 8,
      farm_id: 7,
      crop_id: 1,
      recommendation_text: 'Apply gypsum and zinc sulphate along with basal fertilizer in Dinajpur alluvial soil.',
      recommended_date: '2026-01-10 13:15:00',
      status: 'Applied'
    },
    {
      recommendation_id: 9,
      farm_id: 7,
      crop_id: 5,
      recommendation_text: 'Prepare raised beds for Kharif onion cultivation to avoid water stagnation.',
      recommended_date: '2026-06-12 09:00:00',
      status: 'Pending'
    }
  ],

  crop_prices: [
    {
      price_id: 1,
      crop_id: 1,
      market_name: 'Rajshahi Shaheb Bazar',
      price_per_kg: 35.00,
      recorded_at: '2026-08-01 07:00:00'
    },
    {
      price_id: 2,
      crop_id: 1,
      market_name: 'Kowran Bazar Wholesale, Dhaka',
      price_per_kg: 37.50,
      recorded_at: '2026-08-01 06:30:00'
    },
    {
      price_id: 3,
      crop_id: 2,
      market_name: 'Mahasthangarh Arat, Bogura',
      price_per_kg: 27.50,
      recorded_at: '2026-08-02 08:00:00'
    },
    {
      price_id: 4,
      crop_id: 2,
      market_name: 'Kowran Bazar Wholesale, Dhaka',
      price_per_kg: 31.00,
      recorded_at: '2026-08-02 06:45:00'
    },
    {
      price_id: 5,
      crop_id: 3,
      market_name: 'Paba Krishi Market, Rajshahi',
      price_per_kg: 44.00,
      recorded_at: '2026-08-03 07:30:00'
    },
    {
      price_id: 6,
      crop_id: 3,
      market_name: 'City Wholesale Market, Rangpur',
      price_per_kg: 46.50,
      recorded_at: '2026-08-03 08:15:00'
    },
    {
      price_id: 7,
      crop_id: 4,
      market_name: 'Bahadur Bazar, Dinajpur',
      price_per_kg: 39.00,
      recorded_at: '2026-08-04 09:00:00'
    },
    {
      price_id: 8,
      crop_id: 5,
      market_name: 'Taherpur Haat, Rajshahi',
      price_per_kg: 62.00,
      recorded_at: '2026-08-05 07:00:00'
    },
    {
      price_id: 9,
      crop_id: 5,
      market_name: 'Kowran Bazar Wholesale, Dhaka',
      price_per_kg: 68.00,
      recorded_at: '2026-08-05 06:15:00'
    },
    {
      price_id: 10,
      crop_id: 6,
      market_name: 'Kansat Mango Bazar, Chapainawabganj',
      price_per_kg: 92.00,
      recorded_at: '2026-08-06 08:30:00'
    },
    {
      price_id: 11,
      crop_id: 6,
      market_name: 'Baneswar Mango Haat, Rajshahi',
      price_per_kg: 96.50,
      recorded_at: '2026-08-06 09:15:00'
    }
  ]
};
