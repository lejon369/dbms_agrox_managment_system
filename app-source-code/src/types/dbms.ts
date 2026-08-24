export interface Farmer {
  farmer_id: number;
  name: string;
  phone: string;
  email?: string | null;
  address: string;
  created_at: string;
}

export interface FarmerProfile {
  profile_id: number;
  farmer_id: number; // UNIQUE FK -> 1:1
  nid_number: string;
  experience_years: number;
  total_land: number; // in decimals / acres
  created_at: string;
}

export interface Farm {
  farm_id: number;
  farmer_id: number; // FK -> 1:M
  farm_name: string;
  location: string;
  land_size: number;
  soil_type: string;
  created_at: string;
}

export interface Crop {
  crop_id: number;
  crop_name: string;
  season: string;
  soil_type: string;
  average_price: number;
}

export interface FarmCrop {
  farm_crop_id: number;
  farm_id: number; // FK -> M:N junction
  crop_id: number; // FK -> M:N junction
  planting_date: string;
  harvest_date: string | null;
  quantity: number; // in kg or mounds
  status: 'Planted' | 'Growing' | 'Harvested' | 'Damaged';
  created_at: string;
}

export interface Recommendation {
  recommendation_id: number;
  farm_id: number; // FK
  crop_id: number; // FK
  recommendation_text: string;
  recommended_date: string;
  status: 'Pending' | 'Applied' | 'Rejected';
}

export interface CropPrice {
  price_id: number;
  crop_id: number; // FK
  market_name: string;
  price_per_kg: number;
  recorded_at: string;
}

export type ViewTab = 'dashboard' | 'tables' | 'er_diagram' | 'triggers_procs' | 'queries' | 'sql_scripts' | 'presentation';

export interface DatabaseState {
  farmers: Farmer[];
  farmer_profiles: FarmerProfile[];
  farms: Farm[];
  crops: Crop[];
  farm_crops: FarmCrop[];
  recommendations: Recommendation[];
  crop_prices: CropPrice[];
}

export interface TeacherRequirement {
  id: number;
  title: string;
  category: 'Cardinality' | 'Constraints' | 'Advanced DBMS' | 'Design & Model' | 'Code & Delivery';
  description: string;
  implementation: string;
  status: 'PASSED' | 'VERIFIED';
}

export interface DemoQuery {
  id: number;
  title: string;
  category: string;
  sql: string;
  explanation: string;
  expectedResultDesc: string;
}

export interface FarmerReportRow {
  farmer_name: string;
  phone: string;
  farm_name: string;
  farm_location: string;
  land_size: number;
  soil_type: string;
  crop_name: string;
  planting_date: string;
  harvest_date: string | null;
  cultivation_status: string;
  latest_crop_price: number | null;
  recommendation: string | null;
}
