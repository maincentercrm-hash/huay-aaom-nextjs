// hooks/useCheckMission.ts
import { useQuery } from '@tanstack/react-query';

interface CheckMissionResponse {
  hasMission: boolean;
}

export const useCheckMission = (userId: string | undefined) => {
  return useQuery<CheckMissionResponse, Error>({
    queryKey: ['checkMission', userId],
    queryFn: async () => {
      if (!userId) {
        return { hasMission: false };
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/missions/check?user_id=${userId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to check mission status');
      }

      return response.json();
    },
    enabled: !!userId,
    refetchOnWindowFocus: false,
    staleTime: 30000,      // 30 วินาที
    gcTime: 1000 * 60 * 5, // 5 นาที (เปลี่ยนจาก cacheTime เป็น gcTime)
    retry: 1
  });
};

export default useCheckMission;
