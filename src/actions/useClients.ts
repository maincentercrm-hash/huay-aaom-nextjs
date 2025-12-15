'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import type { ClientsResponse } from '@/types/typeClient';

interface UseClientsParams {
  page?: number;
  limit?: number;
  search?: string;
}

/**
 * Custom hook สำหรับจัดการข้อมูล clients
 * @param params พารามิเตอร์สำหรับ API (page, limit, search)
 * @returns useQuery result พร้อม clients data และ pagination
 */
export const useClients = (params: UseClientsParams = {}) => {
  const { page = 1, limit = 10, search = '' } = params;

  return useQuery<ClientsResponse>({
    queryKey: ['clients', page, limit, search],
    queryFn: async () => {
      try {
        // สร้าง URL parameters
        const searchParams = new URLSearchParams({
          page: page.toString(),
          limit: limit.toString(),
        });

        // เพิ่ม search parameter ถ้ามี
        if (search.trim()) {
          searchParams.append('search', search.trim());
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/clients?${searchParams.toString()}`,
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

        const data: ClientsResponse = await response.json();


        return data;
      } catch (error) {
        console.error('Error fetching clients:', error);
        throw error;
      }
    },
    retry: 3,
    retryDelay: 1000,

    // เก็บข้อมูลไว้ 5 นาที
    staleTime: 5 * 60 * 1000,

    // เก็บข้อมูลเก่าไว้แสดงระหว่างที่กำลัง fetch ข้อมูลใหม่
    placeholderData: (previousData) => previousData,
  });
};

/**
 * Hook สำหรับลบ client
 * @param onSuccess callback เมื่อลบสำเร็จ
 * @returns mutation function
 */
export const useDeleteClient = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (clientId: string) => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/clients/${clientId}`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    },
    onSuccess: () => {
      // Invalidate และ refetch clients data
      queryClient.invalidateQueries({ queryKey: ['clients'] });

      if (onSuccess) {
        onSuccess();
      }
    },
    onError: (error: Error) => {
      console.error('Error deleting client:', error);
    },
  });
};
