// User types
export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDto {
  email: string;
  username: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

// Board types
export interface Board {
  id: string;
  title: string;
  description?: string;
  color: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  members: BoardMember[];
  lists: List[];
}

export interface CreateBoardDto {
  title: string;
  description?: string;
  color?: string;
  isPublic?: boolean;
}

export interface UpdateBoardDto {
  title?: string;
  description?: string;
  color?: string;
  isPublic?: boolean;
}

// Board member types
export interface BoardMember {
  id: string;
  role: Role;
  userId: string;
  boardId: string;
  user: User;
}

export enum Role {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
  VIEWER = 'VIEWER'
}

// List types
export interface List {
  id: string;
  title: string;
  position: number;
  boardId: string;
  cards: Card[];
}

export interface CreateListDto {
  title: string;
  position: number;
  boardId: string;
}

export interface UpdateListDto {
  title?: string;
  position?: number;
}

// Card types
export interface Card {
  id: string;
  title: string;
  description?: string;
  position: number;
  dueDate?: Date;
  isCompleted: boolean;
  listId: string;
  assigneeId?: string;
  createdAt: Date;
  updatedAt: Date;
  assignee?: User;
  labels: CardLabel[];
  checklists: Checklist[];
  comments: Comment[];
  attachments: Attachment[];
}

export interface CreateCardDto {
  title: string;
  description?: string;
  position: number;
  listId: string;
  assigneeId?: string;
  dueDate?: Date;
}

export interface UpdateCardDto {
  title?: string;
  description?: string;
  position?: number;
  assigneeId?: string;
  dueDate?: Date;
  isCompleted?: boolean;
}

// Label types
export interface Label {
  id: string;
  name: string;
  color: string;
  boardId: string;
}

export interface CreateLabelDto {
  name: string;
  color: string;
  boardId: string;
}

export interface CardLabel {
  id: string;
  cardId: string;
  labelId: string;
  label: Label;
}

// Checklist types
export interface Checklist {
  id: string;
  title: string;
  cardId: string;
  items: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
  position: number;
  checklistId: string;
}

export interface CreateChecklistDto {
  title: string;
  cardId: string;
}

export interface CreateChecklistItemDto {
  text: string;
  position: number;
  checklistId: string;
}

// Comment types
export interface Comment {
  id: string;
  content: string;
  cardId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  user: User;
}

export interface CreateCommentDto {
  content: string;
  cardId: string;
}

// Attachment types
export interface Attachment {
  id: string;
  filename: string;
  path: string;
  size: number;
  mimeType: string;
  cardId: string;
  createdAt: Date;
}

// Activity types
export interface Activity {
  id: string;
  type: ActivityType;
  data?: any;
  userId: string;
  boardId?: string;
  cardId?: string;
  createdAt: Date;
  user: User;
}

export enum ActivityType {
  BOARD_CREATED = 'BOARD_CREATED',
  BOARD_UPDATED = 'BOARD_UPDATED',
  BOARD_DELETED = 'BOARD_DELETED',
  LIST_CREATED = 'LIST_CREATED',
  LIST_UPDATED = 'LIST_UPDATED',
  LIST_DELETED = 'LIST_DELETED',
  CARD_CREATED = 'CARD_CREATED',
  CARD_UPDATED = 'CARD_UPDATED',
  CARD_DELETED = 'CARD_DELETED',
  CARD_MOVED = 'CARD_MOVED',
  CARD_ASSIGNED = 'CARD_ASSIGNED',
  COMMENT_ADDED = 'COMMENT_ADDED',
  COMMENT_UPDATED = 'COMMENT_UPDATED',
  COMMENT_DELETED = 'COMMENT_DELETED',
  MEMBER_ADDED = 'MEMBER_ADDED',
  MEMBER_REMOVED = 'MEMBER_REMOVED',
  MEMBER_ROLE_CHANGED = 'MEMBER_ROLE_CHANGED'
}

// Socket.IO event types
export interface SocketEvents {
  // Board events
  'board:join': (boardId: string) => void;
  'board:leave': (boardId: string) => void;
  'board:created': (board: Board) => void;
  'board:updated': (board: Board) => void;
  'board:deleted': (boardId: string) => void;

  // List events
  'list:created': (list: List) => void;
  'list:updated': (list: List) => void;
  'list:deleted': (listId: string) => void;
  'list:moved': (listId: string, position: number) => void;

  // Card events
  'card:created': (card: Card) => void;
  'card:updated': (card: Card) => void;
  'card:deleted': (cardId: string) => void;
  'card:moved': (cardId: string, listId: string, position: number) => void;

  // Comment events
  'comment:added': (comment: Comment) => void;
  'comment:updated': (comment: Comment) => void;
  'comment:deleted': (commentId: string) => void;

  // Member events
  'member:added': (member: BoardMember) => void;
  'member:removed': (memberId: string) => void;
  'member:role-changed': (member: BoardMember) => void;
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
export interface AuthResponse {
  user: User;
  token: string;
}

export interface JwtPayload {
  userId: string;
  email: string;
  username: string;
  iat: number;
  exp: number;
}
