import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';

import type { MissionApiResponse } from '@/types/missionTypes';



export const useMissionHistory = (userId: string) => {
  const [page, setPage] = useState(1);

  const fetchMissionHistory = async (userId: string, page: number): Promise<MissionApiResponse> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/tbl_mission/search?query=${userId}&field=user_id&page=${page}`);

    if (!response.ok) {
      throw new Error('Failed to fetch mission history');
    }


    return response.json();
  };

  const { data, isLoading, error } = useQuery<MissionApiResponse>({
    queryKey: ['missionHistory', userId, page],
    queryFn: () => fetchMissionHistory(userId, page),
    enabled: !!userId,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return {
    missions: data?.items,
    isLoading,
    error,
    pagination: data ? {
      currentPage: data.currentPage,
      totalPages: data.totalPages,
      totalItems: data.totalItems
    } : null,
    handlePageChange,
  };
};
