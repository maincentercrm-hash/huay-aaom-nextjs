// hooks/useDashboard.ts
import { useQuery } from '@tanstack/react-query';

export interface UserDetail {
  phone_number: string;
  current_tier: number;
  current_level: number;
  status: string;
  target: number;
  last_updated: string;
}

export interface TierStat {
  name: string;
  total_users: number;
  completed_users: number;
  processing_users: number;
  failed_users: number;
  level_counts: { [key: number]: number };
  user_details: UserDetail[];
}

export interface DashboardData {
  total_missions: number;
  tier_stats: TierStat[];
}

export function useDashboard() {
  return useQuery<DashboardData>({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/dashboard`);

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }


      return response.json();
    },
    refetchInterval: 30000 // Refresh every 30 seconds
  });
}
