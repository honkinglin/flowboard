import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateListDto } from './dto/create-list.dto';
import { UpdateListDto } from './dto/update-list.dto';
import { List, Role } from '@flowboard/types';

@Injectable()
export class ListsService {
  constructor(private prisma: PrismaService) {}

  async create(createListDto: CreateListDto, userId: string): Promise<List> {
    // Check if user has permission to add lists to this board
    const boardMember = await this.prisma.boardMember.findFirst({
      where: {
        boardId: createListDto.boardId,
        userId,
        role: {
          in: [Role.ADMIN, Role.MEMBER],
        },
      },
    });

    if (!boardMember) {
      throw new ForbiddenException(
        'You do not have permission to create lists in this board',
      );
    }

    const list = await this.prisma.list.create({
      data: createListDto,
      include: {
        cards: {
          orderBy: { position: 'asc' },
          include: {
            assignee: {
              select: {
                id: true,
                email: true,
                username: true,
                avatar: true,
                createdAt: true,
                updatedAt: true,
              },
            },
            labels: {
              include: {
                label: true,
              },
            },
            checklists: {
              include: {
                items: true,
              },
            },
            comments: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                    username: true,
                    avatar: true,
                    createdAt: true,
                    updatedAt: true,
                  },
                },
              },
            },
            attachments: true,
          },
        },
      },
    });

    return list as List;
  }

  async findAll(boardId: string, userId: string): Promise<List[]> {
    // Check if user has access to this board
    const hasAccess = await this.checkBoardAccess(boardId, userId);
    if (!hasAccess) {
      throw new ForbiddenException('You do not have access to this board');
    }

    const lists = await this.prisma.list.findMany({
      where: { boardId },
      include: {
        cards: {
          orderBy: { position: 'asc' },
          include: {
            assignee: {
              select: {
                id: true,
                email: true,
                username: true,
                avatar: true,
                createdAt: true,
                updatedAt: true,
              },
            },
            labels: {
              include: {
                label: true,
              },
            },
            checklists: {
              include: {
                items: true,
              },
            },
            comments: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                    username: true,
                    avatar: true,
                    createdAt: true,
                    updatedAt: true,
                  },
                },
              },
            },
            attachments: true,
          },
        },
      },
      orderBy: { position: 'asc' },
    });

    return lists as List[];
  }

  async findOne(id: string, userId: string): Promise<List> {
    const list = await this.prisma.list.findUnique({
      where: { id },
      include: {
        board: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
        cards: {
          orderBy: { position: 'asc' },
          include: {
            assignee: {
              select: {
                id: true,
                email: true,
                username: true,
                avatar: true,
                createdAt: true,
                updatedAt: true,
              },
            },
            labels: {
              include: {
                label: true,
              },
            },
            checklists: {
              include: {
                items: true,
              },
            },
            comments: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                    username: true,
                    avatar: true,
                    createdAt: true,
                    updatedAt: true,
                  },
                },
              },
            },
            attachments: true,
          },
        },
      },
    });

    if (!list) {
      throw new NotFoundException('List not found');
    }

    // Check if user has access to this board
    const hasAccess = list.board.isPublic || list.board.members.length > 0;
    if (!hasAccess) {
      throw new ForbiddenException('You do not have access to this list');
    }

    // Remove board data from response
    const { board, ...listData } = list;
    return listData as List;
  }

  async update(
    id: string,
    updateListDto: UpdateListDto,
    userId: string,
  ): Promise<List> {
    // First get the list to check board access
    const existingList = await this.prisma.list.findUnique({
      where: { id },
      include: { board: true },
    });

    if (!existingList) {
      throw new NotFoundException('List not found');
    }

    // Check if user has permission to update lists in this board
    const boardMember = await this.prisma.boardMember.findFirst({
      where: {
        boardId: existingList.boardId,
        userId,
        role: {
          in: [Role.ADMIN, Role.MEMBER],
        },
      },
    });

    if (!boardMember) {
      throw new ForbiddenException(
        'You do not have permission to update this list',
      );
    }

    const list = await this.prisma.list.update({
      where: { id },
      data: updateListDto,
      include: {
        cards: {
          orderBy: { position: 'asc' },
          include: {
            assignee: {
              select: {
                id: true,
                email: true,
                username: true,
                avatar: true,
                createdAt: true,
                updatedAt: true,
              },
            },
            labels: {
              include: {
                label: true,
              },
            },
            checklists: {
              include: {
                items: true,
              },
            },
            comments: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                    username: true,
                    avatar: true,
                    createdAt: true,
                    updatedAt: true,
                  },
                },
              },
            },
            attachments: true,
          },
        },
      },
    });

    return list as List;
  }

  async remove(id: string, userId: string): Promise<void> {
    // First get the list to check board access
    const existingList = await this.prisma.list.findUnique({
      where: { id },
      include: { board: true },
    });

    if (!existingList) {
      throw new NotFoundException('List not found');
    }

    // Check if user has permission to delete lists in this board
    const boardMember = await this.prisma.boardMember.findFirst({
      where: {
        boardId: existingList.boardId,
        userId,
        role: {
          in: [Role.ADMIN, Role.MEMBER],
        },
      },
    });

    if (!boardMember) {
      throw new ForbiddenException(
        'You do not have permission to delete this list',
      );
    }

    await this.prisma.list.delete({
      where: { id },
    });
  }

  private async checkBoardAccess(
    boardId: string,
    userId: string,
  ): Promise<boolean> {
    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
      include: {
        members: {
          where: { userId },
        },
      },
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    return board.isPublic || board.members.length > 0;
  }
}
