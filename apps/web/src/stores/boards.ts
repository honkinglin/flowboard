import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Board, CreateBoardDto, UpdateBoardDto, Role, UpdateListDto, UpdateCardDto } from '@flowboard/types';
import { boardsApi } from '../api/boards';
import { listsApi } from '../api/lists';
import { cardsApi } from '../api/cards';
import { useNotificationStore } from './notifications';

interface BoardsState {
  boards: Board[];
  currentBoard: Board | null;
  loading: boolean;
  error: string | null;

  // Actions
  fetchBoards: () => Promise<void>;
  fetchBoard: (id: string) => Promise<void>;
  createBoard: (data: CreateBoardDto) => Promise<Board>;
  updateBoard: (id: string, data: UpdateBoardDto) => Promise<void>;
  deleteBoard: (id: string) => Promise<void>;
  addMember: (boardId: string, userEmail: string, role: Role) => Promise<void>;
  removeMember: (boardId: string, memberId: string) => Promise<void>;
  updateMemberRole: (boardId: string, memberId: string, role: Role) => Promise<void>;
  updateList: (listId: string, data: UpdateListDto) => Promise<void>;
  deleteList: (listId: string) => Promise<void>;
  updateCard: (cardId: string, data: UpdateCardDto) => Promise<void>;
  deleteCard: (cardId: string) => Promise<void>;
  clearCurrentBoard: () => void;
  clearError: () => void;
}

export const useBoardsStore = create<BoardsState>()(
  devtools(
    (set, get) => ({
      boards: [],
      currentBoard: null,
      loading: false,
      error: null,

      fetchBoards: async () => {
        try {
          set({ loading: true, error: null });
          const boards = await boardsApi.getBoards();
          set({ boards, loading: false });
        } catch (error) {
          set({ 
            boards: [], // Ensure boards is always an array
            error: error instanceof Error ? error.message : 'Failed to fetch boards',
            loading: false 
          });
        }
      },

      fetchBoard: async (id: string) => {
        try {
          set({ loading: true, error: null });
          const board = await boardsApi.getBoard(id);
          set({ currentBoard: board, loading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch board',
            loading: false 
          });
        }
      },

      createBoard: async (data: CreateBoardDto) => {
        try {
          set({ loading: true, error: null });
          const newBoard = await boardsApi.createBoard(data);
          set(state => ({ 
            boards: [...state.boards, newBoard],
            loading: false 
          }));
          useNotificationStore.getState().success('Board Created', `Board "${newBoard.title}" has been created`);
          return newBoard;
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to create board';
          set({ 
            error: errorMessage,
            loading: false 
          });
          useNotificationStore.getState().error('Failed to Create Board', errorMessage);
          throw error;
        }
      },

      updateBoard: async (id: string, data: UpdateBoardDto) => {
        try {
          set({ loading: true, error: null });
          const updatedBoard = await boardsApi.updateBoard(id, data);
          set(state => ({
            boards: state.boards.map(board => 
              board.id === id ? updatedBoard : board
            ),
            currentBoard: state.currentBoard?.id === id ? updatedBoard : state.currentBoard,
            loading: false
          }));
          useNotificationStore.getState().success('Board Updated', 'Board information has been updated');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to update board';
          set({ 
            error: errorMessage,
            loading: false 
          });
          useNotificationStore.getState().error('Failed to Update Board', errorMessage);
          throw error;
        }
      },

      deleteBoard: async (id: string) => {
        try {
          set({ loading: true, error: null });
          await boardsApi.deleteBoard(id);
          set(state => ({
            boards: state.boards.filter(board => board.id !== id),
            currentBoard: state.currentBoard?.id === id ? null : state.currentBoard,
            loading: false
          }));
          useNotificationStore.getState().success('Board Deleted', 'Board has been deleted');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to delete board';
          set({ 
            error: errorMessage,
            loading: false 
          });
          useNotificationStore.getState().error('Failed to Delete Board', errorMessage);
          throw error;
        }
      },

      addMember: async (boardId: string, userEmail: string, role: Role) => {
        try {
          set({ error: null });
          await boardsApi.addMember(boardId, userEmail, role);
          // Refresh the current board to get updated member list
          if (get().currentBoard?.id === boardId) {
            await get().fetchBoard(boardId);
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to add member' 
          });
          throw error;
        }
      },

      removeMember: async (boardId: string, memberId: string) => {
        try {
          set({ error: null });
          await boardsApi.removeMember(boardId, memberId);
          // Refresh the current board to get updated member list
          if (get().currentBoard?.id === boardId) {
            await get().fetchBoard(boardId);
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to remove member' 
          });
          throw error;
        }
      },

      updateMemberRole: async (boardId: string, memberId: string, role: Role) => {
        try {
          set({ error: null });
          await boardsApi.updateMemberRole(boardId, memberId, role);
          // Refresh the current board to get updated member list
          if (get().currentBoard?.id === boardId) {
            await get().fetchBoard(boardId);
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to update member role' 
          });
          throw error;
        }
      },

      updateList: async (listId: string, data: UpdateListDto) => {
        try {
          set({ error: null });
          await listsApi.updateList(listId, data);
          // Refresh the current board to get updated lists
          const currentBoard = get().currentBoard;
          if (currentBoard) {
            await get().fetchBoard(currentBoard.id);
          }
          useNotificationStore.getState().success('List Updated', 'List has been updated');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to update list';
          set({ 
            error: errorMessage
          });
          useNotificationStore.getState().error('Failed to Update List', errorMessage);
          throw error;
        }
      },

      deleteList: async (listId: string) => {
        try {
          set({ error: null });
          await listsApi.deleteList(listId);
          // Refresh the current board to get updated lists
          const currentBoard = get().currentBoard;
          if (currentBoard) {
            await get().fetchBoard(currentBoard.id);
          }
          useNotificationStore.getState().success('List Deleted', 'List has been deleted');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to delete list';
          set({ 
            error: errorMessage
          });
          useNotificationStore.getState().error('Failed to Delete List', errorMessage);
          throw error;
        }
      },

      updateCard: async (cardId: string, data: UpdateCardDto) => {
        try {
          set({ error: null });
          await cardsApi.updateCard(cardId, data);
          // Refresh the current board to get updated cards
          const currentBoard = get().currentBoard;
          if (currentBoard) {
            await get().fetchBoard(currentBoard.id);
          }
          useNotificationStore.getState().success('Card Updated', 'Card has been updated');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to update card';
          set({ 
            error: errorMessage
          });
          useNotificationStore.getState().error('Failed to Update Card', errorMessage);
          throw error;
        }
      },

      deleteCard: async (cardId: string) => {
        try {
          set({ error: null });
          await cardsApi.deleteCard(cardId);
          // Refresh the current board to get updated cards
          const currentBoard = get().currentBoard;
          if (currentBoard) {
            await get().fetchBoard(currentBoard.id);
          }
          useNotificationStore.getState().success('Card Deleted', 'Card has been deleted');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to delete card';
          set({ 
            error: errorMessage
          });
          useNotificationStore.getState().error('Failed to Delete Card', errorMessage);
          throw error;
        }
      },

      clearCurrentBoard: () => set({ currentBoard: null }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'boards-store',
    }
  )
);
