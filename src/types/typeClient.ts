export interface TypeClient {
  id: string;
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
  phoneNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClientsPagination {
  current_page: number;
  has_next: boolean;
  has_prev: boolean;
  limit: number;
  total_count: number;
  total_pages: number;
}

export interface ClientsResponse {
  clients: TypeClient[];
  pagination: ClientsPagination;
}