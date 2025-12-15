import { useEffect, useRef } from 'react';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';

import type { MissionApiResponse, TypesMission } from '@/types/missionTypes';

const fetchProcessingMission = async (userId: string): Promise<MissionApiResponse> => {
  // console.log('Fetching mission data...', new Date().toISOString());
  const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/tbl_mission/search?query=${userId}&field=user_id&status=processing&limit=1`);

  if (!response.ok) {
    throw new Error('Failed to fetch processing mission');
  }

  const data: MissionApiResponse = await response.json();

  // console.log('Mission data fetched:', new Date().toISOString());

  return data;
};

const fetchCurrentBet = async (userId: string, startDate: string, endDate: string): Promise<number> => {
  // console.log('Fetching current bet...', new Date().toISOString());

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/user-bet?userId=${userId}&startDate=${startDate}&endDate=${endDate}`);

    if (!response.ok) {
      throw new Error('Failed to fetch current bet');
    }

    const data = await response.json();

    console.log('Current bet fetched:', data.bet, new Date().toISOString());
    console.log('Response:', response);

    return data.bet || 0;
  } catch (error) {
    console.error('Error fetching current bet:', error);

    return 0;
  }
};

export const useProcessingMission = (userId: string | undefined): UseQueryResult<MissionApiResponse, Error> & { currentBet: number | null } => {
  const queryClient = useQueryClient();
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const missionQuery = useQuery<MissionApiResponse, Error>({
    queryKey: ['processingMission', userId],
    queryFn: () => {
      if (!userId) {
        throw new Error('User ID is required');
      }


      return fetchProcessingMission(userId);
    },
    refetchOnWindowFocus: false,
    enabled: !!userId,
    retry: false,
  });

  const currentBetQuery = useQuery<number, Error>({
    queryKey: ['currentBet', userId],
    queryFn: async () => {
      if (!userId || !missionQuery.data || !missionQuery.data.items.length) {
        throw new Error('User ID or mission data is missing');
      }

      const mission = missionQuery.data.items[0];
      const currentTier = mission.tiers.find(tier => tier.status === 'processing');

      if (!currentTier) {
        throw new Error('No processing tier found');
      }

      const currentLevel = currentTier.levels[currentTier.levels.length - 1];
      const startDate = new Date(currentLevel.start_date).toISOString();
      const endDate = new Date(currentLevel.expire_date).toISOString();

      return fetchCurrentBet(userId, startDate, endDate);
    },
    refetchOnWindowFocus: false,
    enabled: !!userId && !!missionQuery.data,
    retry: 3,
    retryDelay: 5000,
  });

  useEffect(() => {
    const setExpirationTimers = (mission: TypesMission) => {
      timerRef.current.forEach(clearTimeout);
      timerRef.current = [];

      const now = new Date().getTime();

      mission.tiers.forEach((tier, tierIndex) => {
        tier.levels.forEach((level, levelIndex) => {
          const expireTime = new Date(level.expire_date).getTime();
          const timeUntilExpire = expireTime - now;

          if (timeUntilExpire > 0) {
            const timer = setTimeout(() => {
              console.log(`Level ${levelIndex + 1} in Tier ${tierIndex + 1} expired. Refetching data.`);
              queryClient.invalidateQueries({ queryKey: ['processingMission', userId] });
              queryClient.invalidateQueries({ queryKey: ['currentBet', userId] });
            }, timeUntilExpire);

            timerRef.current.push(timer);
          }
        });
      });
    };

    if (missionQuery.data && Array.isArray(missionQuery.data.items) && missionQuery.data.items.length > 0) {
      setExpirationTimers(missionQuery.data.items[0]);
    }

    return () => {
      timerRef.current.forEach(clearTimeout);
    };
  }, [missionQuery.data, userId, queryClient]);

  return {
    ...missionQuery,
    currentBet: currentBetQuery.data ?? null,
  };
};
