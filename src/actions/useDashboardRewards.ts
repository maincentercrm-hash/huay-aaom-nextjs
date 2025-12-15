'use client'

import { useQuery } from '@tanstack/react-query';

interface RewardSummary {
  pending: number
  approved: number
  rejected: number
  total: number
  totalPaid: number
}

interface PendingReward {
  logId: string
  userId: string
  displayName: string
  phoneNumber: string
  pictureUrl?: string
  tier?: number
  level?: number
  rewardAmount: number
  createdAt: string
  missionDetail?: string
}

interface DashboardRewardsResponse {
  success: boolean
  summary: RewardSummary
  data: PendingReward[]
}

/**
 * Custom hook สำหรับดึงข้อมูล Pending Rewards
 * @returns useQuery result พร้อม rewards data
 */
export const useDashboardRewards = () => {
  return useQuery<DashboardRewardsResponse>({
    queryKey: ['dashboardRewards'],
    queryFn: async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/dashboard/pending-rewards`,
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

        const result: DashboardRewardsResponse = await response.json();

        // Return the full response (summary + data)
        return result;
      } catch (error) {
        console.error('Error fetching dashboard rewards:', error);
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
