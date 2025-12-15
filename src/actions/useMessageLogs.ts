import { useState } from 'react';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface MessageLog {
  _id: string;
  user_id: string;
  status: string;
  tier: string;
  level: string;
  mission_id: string;
  sent_at: string;
  read_at?: string;
  flex_content: {
    title: string;
    description: string;
    sub_description?: string;
  };
}

interface MessageLogResponse {
  items: MessageLog[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
}

const updateMessageStatus = async (messageId: string): Promise<void> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/tbl_logs_message/${messageId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: 'read',
      read_at: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to update message status');
  }
};


export const useMessageLogs = (userId: string) => {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const fetchMessageLogs = async (userId: string, page: number): Promise<MessageLogResponse> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/tbl_logs_message/search?query=${userId}&field=user_id&page=${page}`);

    if (!response.ok) {
      throw new Error('Failed to fetch message logs');
    }


    return response.json();
  };

  const { data, isLoading, error } = useQuery<MessageLogResponse>({
    queryKey: ['messageLogs', userId, page],
    queryFn: () => fetchMessageLogs(userId, page),
    enabled: !!userId,
  });

  const updateStatusMutation = useMutation({
    mutationFn: updateMessageStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messageLogs', userId] });
    },
  });

  const markAsRead = (messageId: string) => {
    updateStatusMutation.mutate(messageId);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return {
    messages: data?.items,
    isLoading,
    error,
    markAsRead,
    pagination: data ? {
      currentPage: data.currentPage,
      totalPages: data.totalPages,
      totalItems: data.totalItems
    } : null,
    handlePageChange,
  };
};
