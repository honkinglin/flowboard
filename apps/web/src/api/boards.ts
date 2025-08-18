import { api } from '../utils/api';
import { 
  Board, 
  CreateBoardDto, 
  UpdateBoardDto, 
  Role 
} from '@flowboard/types';

export const boardsApi = {
  // Board CRUD operations
  async getBoards(): Promise<Board[]> {
    const response = await api.get<Board[]>('/boards');
    return response;
  },

  async getBoard(id: string): Promise<Board> {
    const response = await api.get<Board>(`/boards/${id}`);
    return response;
  },

  async createBoard(data: CreateBoardDto): Promise<Board> {
    const response = await api.post<Board>('/boards', data);
    return response;
  },

  async updateBoard(id: string, data: UpdateBoardDto): Promise<Board> {
    const response = await api.patch<Board>(`/boards/${id}`, data);
    return response;
  },

  async deleteBoard(id: string): Promise<void> {
    await api.delete(`/boards/${id}`);
  },

  // Board member management
  async addMember(boardId: string, userEmail: string, role: Role): Promise<void> {
    await api.post(`/boards/${boardId}/members`, { userEmail, role });
  },

  async removeMember(boardId: string, memberId: string): Promise<void> {
    await api.delete(`/boards/${boardId}/members/${memberId}`);
  },

  async updateMemberRole(boardId: string, memberId: string, role: Role): Promise<void> {
    await api.patch(`/boards/${boardId}/members/${memberId}/role`, { role });
  },
};
