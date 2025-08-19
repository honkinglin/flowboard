import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Board, CreateBoardDto, UpdateBoardDto, Role, UpdateListDto, UpdateCardDto, CreateListDto } from '@flowboard/types';
import { boardsApi } from '../api/boards';
import { listsApi } from '../api/lists';
import { cardsApi } from '../api/cards';
import { useNotificationStore } from './notifications';

interface BoardsState {
  boards: Board[];
  currentBoard: Board | null;
  loading: boolean;
  error: string | null;
  // Add cache for board data
  boardCache: Map<string, { board: Board; timestamp: number }>;
  boardsListCache: { boards: Board[]; timestamp: number } | null;
  cacheTimeout: number; // 5 minutes

  // Actions
  fetchBoards: () => Promise<void>;
  fetchBoard: (id: string) => Promise<void>;
  createBoard: (data: CreateBoardDto) => Promise<Board>;
  updateBoard: (id: string, data: UpdateBoardDto) => Promise<void>;
  deleteBoard: (id: string) => Promise<void>;
  addMember: (boardId: string, userEmail: string, role: Role) => Promise<void>;
  removeMember: (boardId: string, memberId: string) => Promise<void>;
  updateMemberRole: (boardId: string, memberId: string, role: Role) => Promise<void>;
  createList: (data: CreateListDto) => Promise<void>;
  updateList: (listId: string, data: UpdateListDto) => Promise<void>;
  deleteList: (listId: string) => Promise<void>;
  updateCard: (cardId: string, data: UpdateCardDto) => Promise<void>;
  deleteCard: (cardId: string) => Promise<void>;
  clearCurrentBoard: () => void;
  clearError: () => void;
  clearBoardCache: (boardId?: string) => void;
  clearBoardsListCache: () => void;
}

export const useBoardsStore = create<BoardsState>()(
  devtools(
    (set, get) => ({
      boards: [],
      currentBoard: null,
      loading: false,
      error: null,
      boardCache: new Map(),
      boardsListCache: null,
      cacheTimeout: 5 * 60 * 1000, // 5 minutes

      fetchBoards: async () => {
        const state = get();
        const now = Date.now();
        const cached = state.boardsListCache;
        
        // Check if we have a valid cached version
        if (cached && (now - cached.timestamp) < state.cacheTimeout) {
          set({ boards: cached.boards, loading: false });
          return;
        }

        try {
          set({ loading: true, error: null });
          const boards = await boardsApi.getBoards();
          set({ 
            boards, 
            loading: false,
            boardsListCache: { boards, timestamp: now }
          });
        } catch (error) {
          set({ 
            boards: [], // Ensure boards is always an array
            error: error instanceof Error ? error.message : 'Failed to fetch boards',
            loading: false 
          });
        }
      },

      fetchBoard: async (id: string) => {
        const state = get();
        const now = Date.now();
        const cached = state.boardCache.get(id);
        
        // Check if we have a valid cached version
        if (cached && (now - cached.timestamp) < state.cacheTimeout) {
          set({ currentBoard: cached.board, loading: false });
          return;
        }

        try {
          set({ loading: true, error: null });
          const board = await boardsApi.getBoard(id);
          
          // Update cache
          const newCache = new Map(state.boardCache);
          newCache.set(id, { board, timestamp: now });
          
          set({ 
            currentBoard: board, 
            loading: false,
            boardCache: newCache
          });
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
          // Clear boards list cache
          get().clearBoardsListCache();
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
          // Clear cache for this board
          get().clearBoardCache(id);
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
          // Clear cache for this board and boards list
          get().clearBoardCache(id);
          get().clearBoardsListCache();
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
          // Clear cache and refresh the current board to get updated member list
          get().clearBoardCache(boardId);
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
          // Clear cache and refresh the current board to get updated member list
          get().clearBoardCache(boardId);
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
          // Clear cache and refresh the current board to get updated member list
          get().clearBoardCache(boardId);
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

      createList: async (data: CreateListDto) => {
        try {
          set({ error: null });
          await listsApi.createList(data);
          // Clear cache and refresh the current board to get updated lists
          const currentBoard = get().currentBoard;
          if (currentBoard && currentBoard.id === data.boardId) {
            get().clearBoardCache(currentBoard.id);
            await get().fetchBoard(currentBoard.id);
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to create list';
          set({ 
            error: errorMessage
          });
          throw error;
        }
      },

      updateList: async (listId: string, data: UpdateListDto) => {
        try {
          set({ error: null });
          await listsApi.updateList(listId, data);
          // Clear cache and refresh the current board to get updated lists
          const currentBoard = get().currentBoard;
          if (currentBoard) {
            get().clearBoardCache(currentBoard.id);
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
          // Clear cache and refresh the current board to get updated lists
          const currentBoard = get().currentBoard;
          if (currentBoard) {
            get().clearBoardCache(currentBoard.id);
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
          // Clear cache and refresh the current board to get updated cards
          const currentBoard = get().currentBoard;
          if (currentBoard) {
            get().clearBoardCache(currentBoard.id);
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
          // Clear cache and refresh the current board to get updated cards
          const currentBoard = get().currentBoard;
          if (currentBoard) {
            get().clearBoardCache(currentBoard.id);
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
      clearBoardCache: (boardId?: string) => {
        const state = get();
        const newCache = new Map(state.boardCache);
        
        if (boardId) {
          newCache.delete(boardId);
        } else {
          newCache.clear();
        }
        
        set({ boardCache: newCache });
      },
      clearBoardsListCache: () => set({ boardsListCache: null }),
    }),
    {
      name: 'boards-store',
    }
  )
);
