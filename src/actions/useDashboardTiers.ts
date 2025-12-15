'use client'

import { useQuery } from '@tanstack/react-query';

interface UserInTier {
  id: string
  userId: string
  displayName: string
  pictureUrl?: string
  phoneNumber: string
  currentLevel: number
  status: string
  updatedAt: string
}

interface TierData {
  tier: number
  name: string
  totalUsers: number
  completedUsers: number
  processingUsers: number
  failedUsers: number
  successRate: number
  color: string
  activeUsers: UserInTier[]
}

interface DashboardTiersResponse {
  data: TierData[]
  success: boolean
}

/**
 * Custom hook สำหรับดึงข้อมูล Tier Performance
 * @returns useQuery result พร้อม tier performance data
 */
export const useDashboardTiers = () => {
  return useQuery<TierData[]>({
    queryKey: ['dashboardTiers'],
    queryFn: async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/dashboard/tier-performance`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: DashboardTiersResponse = await response.json();

        // Return the data array from the response
        return result.data;
      } catch (error) {
        console.error('Error fetching dashboard tier performance:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,

    // เก็บข้อมูลไว้ 2 นาที
    staleTime: 2 * 60 * 1000,

    // Refetch เมื่อ window focus กลับมา
    refetchOnWindowFocus: true,
  });
};
