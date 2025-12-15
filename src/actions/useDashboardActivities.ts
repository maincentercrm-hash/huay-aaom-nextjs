'use client'

import { useQuery } from '@tanstack/react-query';

interface ActivityUser {
  userId: string
  displayName: string
  pictureUrl?: string
}

interface ActivityMetadata {
  rewardAmount?: number
  missionDetail?: string
  missionId?: string
  callbackTime?: string
}

interface Activity {
  id: string
  type: string
  title: string
  description: string
  timestamp: string
  status?: string
  user: ActivityUser
  metadata: ActivityMetadata
}

interface DashboardActivitiesResponse {
  data: Activity[]
  success: boolean
}

interface UseDashboardActivitiesParams {
  limit?: number
}

/**
 * Custom hook สำหรับดึงข้อมูล Recent Activities
 * @param params พารามิเตอร์สำหรับ API (limit)
 * @returns useQuery result พร้อม activities data
 */
export const useDashboardActivities = (params: UseDashboardActivitiesParams = {}) => {
  const { limit = 10 } = params

  return useQuery<Activity[]>({
    queryKey: ['dashboardActivities', limit],
    queryFn: async () => {
      try {
        const searchParams = new URLSearchParams({
          limit: limit.toString(),
        })

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/dashboard/recent-activities?${searchParams.toString()}`,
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

        const result: DashboardActivitiesResponse = await response.json();

        // Return the data array from the response
        return result.data;
      } catch (error) {
        console.error('Error fetching dashboard activities:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,

    // เก็บข้อมูลไว้ 1 นาที (activities should be fresh)
    staleTime: 1 * 60 * 1000,

    // Refetch เมื่อ window focus กลับมา
    refetchOnWindowFocus: true,
  });
};
