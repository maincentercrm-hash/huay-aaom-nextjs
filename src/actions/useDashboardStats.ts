'use client'

import { useQuery } from '@tanstack/react-query';

interface StatsTrend {
  value: number
  label: string
}

interface StatsItem {
  title: string
  value: number
  icon: string
  color: 'primary' | 'success' | 'error' | 'warning' | 'info'
  trend?: StatsTrend
}

interface DashboardStatsResponse {
  data: StatsItem[]
  success: boolean
}

/**
 * Custom hook สำหรับดึงข้อมูล Dashboard Stats
 * @returns useQuery result พร้อม stats data
 */
export const useDashboardStats = () => {
  return useQuery<StatsItem[]>({
    queryKey: ['dashboardStats'],
    queryFn: async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/dashboard/stats`,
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

        const result: DashboardStatsResponse = await response.json();

        // Return the data array from the response
        return result.data;
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,

    // เก็บข้อมูลไว้ 2 นาที (dashboard data should be fresher)
    staleTime: 2 * 60 * 1000,

    // Refetch เมื่อ window focus กลับมา
    refetchOnWindowFocus: true,
  });
};
