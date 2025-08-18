import { api } from '../utils/api';
import { 
  List, 
  CreateListDto, 
  UpdateListDto 
} from '@flowboard/types';

export const listsApi = {
  async getLists(boardId: string): Promise<List[]> {
    const response = await api.get<List[]>(`/lists?boardId=${boardId}`);
    return response;
  },

  async getList(id: string): Promise<List> {
    const response = await api.get<List>(`/lists/${id}`);
    return response;
  },

  async createList(data: CreateListDto): Promise<List> {
    const response = await api.post<List>('/lists', data);
    return response;
  },

  async updateList(id: string, data: UpdateListDto): Promise<List> {
    const response = await api.patch<List>(`/lists/${id}`, data);
    return response;
  },

  async deleteList(id: string): Promise<void> {
    await api.delete(`/lists/${id}`);
  },
};
