import { api } from '../utils/api';
import { 
  Card, 
  CreateCardDto, 
  UpdateCardDto 
} from '@flowboard/types';

export interface MoveCardDto {
  listId: string;
  position: number;
}

export const cardsApi = {
  async getCards(listId: string): Promise<Card[]> {
    const response = await api.get<Card[]>(`/cards?listId=${listId}`);
    return response;
  },

  async getCard(id: string): Promise<Card> {
    const response = await api.get<Card>(`/cards/${id}`);
    return response;
  },

  async createCard(data: CreateCardDto): Promise<Card> {
    const response = await api.post<Card>('/cards', data);
    return response;
  },

  async updateCard(id: string, data: UpdateCardDto): Promise<Card> {
    const response = await api.patch<Card>(`/cards/${id}`, data);
    return response;
  },

  async moveCard(id: string, data: MoveCardDto): Promise<Card> {
    const response = await api.patch<Card>(`/cards/${id}/move`, data);
    return response;
  },

  async deleteCard(id: string): Promise<void> {
    await api.delete(`/cards/${id}`);
  },
};
