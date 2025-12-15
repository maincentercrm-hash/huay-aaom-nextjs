export interface TypesLevel {
  name: string;
  start_date: string;
  expire_date: string;
  follow_up_date: string;
  status: string;
  current_bet?: number;  // เพิ่ม field นี้
}

export interface TypesTier {
  name: string;
  reward: number;
  target: number;
  levels: TypesLevel[];
  max_level: number;
  status: string;
  current_level: number;
  expire_reward: string;
}

export interface TypesMission {
  _id: string; // เปลี่ยนจาก id เป็น _id ตาม response
  user_id: string;
  phone_number: string;
  status: string;
  current_tier: number;
  created_at: string;
  updated_at: string;
  tiers: TypesTier[];
  consecutive_fails: number;
}

// เพิ่ม interface ใหม่สำหรับ response
export interface MissionApiResponse {
  currentPage: number;
  items: TypesMission[];
  totalItems: number;
  totalPages: number;
}
