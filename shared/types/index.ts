// Shared types between frontend and backend

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
  owner?: User;
  members?: ProjectMember[];
}

export interface ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  role: 'OWNER' | 'MEMBER' | 'VIEWER';
  createdAt: Date;
  user?: User;
}

export interface Board {
  id: string;
  name: string;
  projectId: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  project?: Project;
  lists?: List[];
}

export interface List {
  id: string;
  name: string;
  boardId: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  board?: Board;
  cards?: Card[];
}

export interface Card {
  id: string;
  title: string;
  description?: string;
  listId: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  list?: List;
  comments?: CardComment[];
  attachments?: CardAttachment[];
  labels?: CardLabel[];
}

export interface CardComment {
  id: string;
  content: string;
  cardId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
}

export interface CardAttachment {
  id: string;
  filename: string;
  fileUrl: string;
  cardId: string;
  createdAt: Date;
}

export interface CardLabel {
  id: string;
  name: string;
  color: string;
  cardId: string;
  createdAt: Date;
}

// Socket.IO event types
export interface SocketEvents {
  // Card events
  'card:moved': {
    cardId: string;
    newListId: string;
    newPosition: number;
    userId: string;
  };
  'card:created': {
    card: Card;
    userId: string;
  };
  'card:updated': {
    card: Card;
    userId: string;
  };
  'card:deleted': {
    cardId: string;
    userId: string;
  };
  
  // List events
  'list:created': {
    list: List;
    userId: string;
  };
  'list:updated': {
    list: List;
    userId: string;
  };
  'list:deleted': {
    listId: string;
    userId: string;
  };
  
  // User presence
  'user:joined': {
    userId: string;
    userName: string;
    projectId: string;
  };
  'user:left': {
    userId: string;
    projectId: string;
  };
  
  // Comments
  'comment:created': {
    comment: CardComment;
    userId: string;
  };
  'comment:updated': {
    comment: CardComment;
    userId: string;
  };
  'comment:deleted': {
    commentId: string;
    userId: string;
  };
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Drag and drop types
export interface DragItem {
  id: string;
  type: 'CARD' | 'LIST';
  sourceListId?: string;
  sourcePosition?: number;
}

export interface DropResult {
  item: DragItem;
  destination?: {
    listId: string;
    position: number;
  };
  source?: {
    listId: string;
    position: number;
  };
}
