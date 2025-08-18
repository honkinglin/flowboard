import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { Board, Role, User } from '@flowboard/types';

@Injectable()
export class BoardsService {
  constructor(private prisma: PrismaService) {}

  async create(createBoardDto: CreateBoardDto, userId: string): Promise<Board> {
    const board = await this.prisma.board.create({
      data: {
        ...createBoardDto,
        members: {
          create: {
            userId,
            role: Role.ADMIN,
          },
        },
      },
      include: {
        members: {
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
        lists: {
          orderBy: { position: 'asc' },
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
        },
      },
    });

    return board as Board;
  }

  async findAll(userId: string): Promise<Board[]> {
    const boards = await this.prisma.board.findMany({
      where: {
        OR: [
          { isPublic: true },
          {
            members: {
              some: {
                userId,
              },
            },
          },
        ],
      },
      include: {
        members: {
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
        lists: {
          orderBy: { position: 'asc' },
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
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return boards as Board[];
  }

  async findOne(id: string, userId: string): Promise<Board> {
    const board = await this.prisma.board.findFirst({
      where: {
        id,
        OR: [
          { isPublic: true },
          {
            members: {
              some: {
                userId,
              },
            },
          },
        ],
      },
      include: {
        members: {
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
        lists: {
          orderBy: { position: 'asc' },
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
        },
      },
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    return board as Board;
  }

  async update(
    id: string,
    updateBoardDto: UpdateBoardDto,
    userId: string,
  ): Promise<Board> {
    // Check if user has permission to update the board
    const boardMember = await this.prisma.boardMember.findFirst({
      where: {
        boardId: id,
        userId,
        role: {
          in: [Role.ADMIN, Role.MEMBER],
        },
      },
    });

    if (!boardMember) {
      throw new ForbiddenException(
        'You do not have permission to update this board',
      );
    }

    const board = await this.prisma.board.update({
      where: { id },
      data: updateBoardDto,
      include: {
        members: {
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
        lists: {
          orderBy: { position: 'asc' },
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
        },
      },
    });

    return board as Board;
  }

  async remove(id: string, userId: string): Promise<void> {
    // Check if user is admin of the board
    const boardMember = await this.prisma.boardMember.findFirst({
      where: {
        boardId: id,
        userId,
        role: Role.ADMIN,
      },
    });

    if (!boardMember) {
      throw new ForbiddenException(
        'You do not have permission to delete this board',
      );
    }

    await this.prisma.board.delete({
      where: { id },
    });
  }

  async addMember(
    boardId: string,
    userEmail: string,
    role: Role,
    requestingUserId: string,
  ): Promise<void> {
    // Check if requesting user is admin
    const requestingMember = await this.prisma.boardMember.findFirst({
      where: {
        boardId,
        userId: requestingUserId,
        role: Role.ADMIN,
      },
    });

    if (!requestingMember) {
      throw new ForbiddenException(
        'You do not have permission to add members to this board',
      );
    }

    // Find user by email
    const user = await this.prisma.user.findUnique({
      where: { email: userEmail },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check if user is already a member
    const existingMember = await this.prisma.boardMember.findUnique({
      where: {
        userId_boardId: {
          userId: user.id,
          boardId,
        },
      },
    });

    if (existingMember) {
      throw new ConflictException('User is already a member of this board');
    }

    await this.prisma.boardMember.create({
      data: {
        userId: user.id,
        boardId,
        role,
      },
    });
  }

  async removeMember(
    boardId: string,
    memberId: string,
    requestingUserId: string,
  ): Promise<void> {
    // Check if requesting user is admin
    const requestingMember = await this.prisma.boardMember.findFirst({
      where: {
        boardId,
        userId: requestingUserId,
        role: Role.ADMIN,
      },
    });

    if (!requestingMember) {
      throw new ForbiddenException(
        'You do not have permission to remove members from this board',
      );
    }

    // Don't allow removing the last admin
    const adminCount = await this.prisma.boardMember.count({
      where: {
        boardId,
        role: Role.ADMIN,
      },
    });

    const memberToRemove = await this.prisma.boardMember.findUnique({
      where: { id: memberId },
    });

    if (memberToRemove?.role === Role.ADMIN && adminCount === 1) {
      throw new ForbiddenException(
        'Cannot remove the last admin from the board',
      );
    }

    await this.prisma.boardMember.delete({
      where: { id: memberId },
    });
  }

  async updateMemberRole(
    boardId: string,
    memberId: string,
    role: Role,
    requestingUserId: string,
  ): Promise<void> {
    // Check if requesting user is admin
    const requestingMember = await this.prisma.boardMember.findFirst({
      where: {
        boardId,
        userId: requestingUserId,
        role: Role.ADMIN,
      },
    });

    if (!requestingMember) {
      throw new ForbiddenException(
        'You do not have permission to update member roles',
      );
    }

    await this.prisma.boardMember.update({
      where: { id: memberId },
      data: { role },
    });
  }
}
