// Re-export shared types
export * from '@flowboard/types';

// Frontend specific types
export interface AppState {
  user: import('@flowboard/types').User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AuthState {
  user: import('@flowboard/types').User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface BoardState {
  boards: import('@flowboard/types').Board[];
  currentBoard: import('@flowboard/types').Board | null;
  isLoading: boolean;
  error: string | null;
}

export interface CardState {
  cards: import('@flowboard/types').Card[];
  currentCard: import('@flowboard/types').Card | null;
  isLoading: boolean;
  error: string | null;
}

// API Response types
export interface ApiError {
  message: string;
  status: number;
  code?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
}

export interface CreateBoardFormData {
  title: string;
  description?: string;
  color?: string;
  isPublic?: boolean;
}

export interface CreateCardFormData {
  title: string;
  description?: string;
  listId: string;
  assigneeId?: string;
  dueDate?: Date;
}

// UI types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

// Drag and Drop types
export interface DragItem {
  id: string;
  type: 'card' | 'list';
  data?: any;
}

export interface DropResult {
  active: DragItem;
  over: DragItem | null;
  delta: {
    x: number;
    y: number;
  };
}

// Socket types
export interface SocketEvent {
  type: string;
  data: any;
  timestamp: number;
}

export interface SocketState {
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
}
