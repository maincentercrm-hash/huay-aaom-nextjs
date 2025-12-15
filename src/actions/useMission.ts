import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { TypesMission } from '@/types/missionTypes';

export const createMission = async ({ userId, phoneNumber }: { userId: string; phoneNumber: string }): Promise<TypesMission> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/missions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      phone_number: phoneNumber
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to create mission');
  }

  return response.json();
};

const updateMissionStatus = async ({ missionId, tierIndex }: { missionId: string; tierIndex: number }): Promise<TypesMission> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/missions/${missionId}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tierIndex }),
  });

  if (!response.ok) {
    throw new Error('Failed to update mission status');
  }

  return response.json();
};

const claimReward = async (missionId: string): Promise<{ status: string; message: string }> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/missions/${missionId}/claim-reward`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new Error('Failed to claim reward');
  }

  return response.json();
};

export const useMission = () => {
  const queryClient = useQueryClient();

  const createMissionMutation = useMutation({
    mutationFn: createMission,
    onSuccess: (data, params) => {
      queryClient.setQueryData(['processingMission', params.userId], data);
    },
  });

  const updateMissionStatusMutation = useMutation({
    mutationFn: updateMissionStatus,
    onSuccess: (data) => {
      queryClient.setQueryData(['processingMission', data.user_id], data);
    },
  });

  const claimRewardMutation = useMutation({
    mutationFn: claimReward,
    onSuccess: () => {
      // Here we don't update the cache directly, as the status is now "pending"
      // Instead, we invalidate the query to force a refetch
      queryClient.invalidateQueries({ queryKey: ['processingMission'] });
    },
  });

  return {
    createMission: createMissionMutation.mutate,
    updateMissionStatus: updateMissionStatusMutation.mutate,
    claimReward: claimRewardMutation.mutateAsync, // Changed to mutateAsync to allow handling of the pending state
    isLoading: createMissionMutation.isPending || updateMissionStatusMutation.isPending || claimRewardMutation.isPending,
    error: createMissionMutation.error || updateMissionStatusMutation.error || claimRewardMutation.error,
  };
};
