// เปลี่ยนให้ TypeCommunity ใช้ structure เดียวกับ TypeClient
export interface TypeCommunity {
  id: string;
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
  phoneNumber?: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: any; // เพื่อรองรับ fields อื่นๆ ที่อาจมี
}