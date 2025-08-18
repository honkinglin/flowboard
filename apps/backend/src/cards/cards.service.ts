import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { MoveCardDto } from './dto/move-card.dto';
import { Card, Role } from '@flowboard/types';

@Injectable()
export class CardsService {
  constructor(private prisma: PrismaService) {}

  async create(createCardDto: CreateCardDto, userId: string): Promise<Card> {
    // Check if user has permission to add cards to this list
    const list = await this.prisma.list.findUnique({
      where: { id: createCardDto.listId },
      include: {
        board: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
      },
    });

    if (!list) {
      throw new NotFoundException('List not found');
    }

    const hasAccess = list.board.isPublic || list.board.members.length > 0;
    const hasPermission = list.board.members.some(
      (member) => member.role === Role.ADMIN || member.role === Role.MEMBER,
    );

    if (!hasAccess || !hasPermission) {
      throw new ForbiddenException(
        'You do not have permission to create cards in this list',
      );
    }

    const cardData = {
      ...createCardDto,
      dueDate: createCardDto.dueDate ? new Date(createCardDto.dueDate) : null,
    };

    const card = await this.prisma.card.create({
      data: cardData,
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
    });

    return card as Card;
  }

  async findAll(listId: string, userId: string): Promise<Card[]> {
    // Check if user has access to this list
    const hasAccess = await this.checkListAccess(listId, userId);
    if (!hasAccess) {
      throw new ForbiddenException('You do not have access to this list');
    }

    const cards = await this.prisma.card.findMany({
      where: { listId },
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
      orderBy: { position: 'asc' },
    });

    return cards as Card[];
  }

  async findOne(id: string, userId: string): Promise<Card> {
    const card = await this.prisma.card.findUnique({
      where: { id },
      include: {
        list: {
          include: {
            board: {
              include: {
                members: {
                  where: { userId },
                },
              },
            },
          },
        },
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
    });

    if (!card) {
      throw new NotFoundException('Card not found');
    }

    // Check if user has access to this card
    const hasAccess = card.list.board.isPublic || card.list.board.members.length > 0;
    if (!hasAccess) {
      throw new ForbiddenException('You do not have access to this card');
    }

    // Remove nested list and board data from response
    const { list, ...cardData } = card;
    return cardData as Card;
  }

  async update(
    id: string,
    updateCardDto: UpdateCardDto,
    userId: string,
  ): Promise<Card> {
    // First get the card to check access
    const existingCard = await this.prisma.card.findUnique({
      where: { id },
      include: {
        list: {
          include: {
            board: {
              include: {
                members: {
                  where: { userId },
                },
              },
            },
          },
        },
      },
    });

    if (!existingCard) {
      throw new NotFoundException('Card not found');
    }

    // Check if user has permission to update this card
    const hasAccess = existingCard.list.board.isPublic || existingCard.list.board.members.length > 0;
    const hasPermission = existingCard.list.board.members.some(
      (member) => member.role === Role.ADMIN || member.role === Role.MEMBER,
    );

    if (!hasAccess || !hasPermission) {
      throw new ForbiddenException(
        'You do not have permission to update this card',
      );
    }

    const updateData = {
      ...updateCardDto,
      dueDate: updateCardDto.dueDate ? new Date(updateCardDto.dueDate) : undefined,
    };

    const card = await this.prisma.card.update({
      where: { id },
      data: updateData,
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
    });

    return card as Card;
  }

  async move(id: string, moveCardDto: MoveCardDto, userId: string): Promise<Card> {
    // First get the card to check access
    const existingCard = await this.prisma.card.findUnique({
      where: { id },
      include: {
        list: {
          include: {
            board: {
              include: {
                members: {
                  where: { userId },
                },
              },
            },
          },
        },
      },
    });

    if (!existingCard) {
      throw new NotFoundException('Card not found');
    }

    // Check if user has permission to move this card
    const hasAccess = existingCard.list.board.isPublic || existingCard.list.board.members.length > 0;
    const hasPermission = existingCard.list.board.members.some(
      (member) => member.role === Role.ADMIN || member.role === Role.MEMBER,
    );

    if (!hasAccess || !hasPermission) {
      throw new ForbiddenException(
        'You do not have permission to move this card',
      );
    }

    // Check if target list exists and user has access to it
    const targetList = await this.prisma.list.findUnique({
      where: { id: moveCardDto.listId },
      include: {
        board: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
      },
    });

    if (!targetList) {
      throw new NotFoundException('Target list not found');
    }

    const hasTargetAccess = targetList.board.isPublic || targetList.board.members.length > 0;
    const hasTargetPermission = targetList.board.members.some(
      (member) => member.role === Role.ADMIN || member.role === Role.MEMBER,
    );

    if (!hasTargetAccess || !hasTargetPermission) {
      throw new ForbiddenException(
        'You do not have permission to move cards to the target list',
      );
    }

    const card = await this.prisma.card.update({
      where: { id },
      data: {
        listId: moveCardDto.listId,
        position: moveCardDto.position,
      },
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
    });

    return card as Card;
  }

  async remove(id: string, userId: string): Promise<void> {
    // First get the card to check access
    const existingCard = await this.prisma.card.findUnique({
      where: { id },
      include: {
        list: {
          include: {
            board: {
              include: {
                members: {
                  where: { userId },
                },
              },
            },
          },
        },
      },
    });

    if (!existingCard) {
      throw new NotFoundException('Card not found');
    }

    // Check if user has permission to delete this card
    const hasAccess = existingCard.list.board.isPublic || existingCard.list.board.members.length > 0;
    const hasPermission = existingCard.list.board.members.some(
      (member) => member.role === Role.ADMIN || member.role === Role.MEMBER,
    );

    if (!hasAccess || !hasPermission) {
      throw new ForbiddenException(
        'You do not have permission to delete this card',
      );
    }

    await this.prisma.card.delete({
      where: { id },
    });
  }

  private async checkListAccess(listId: string, userId: string): Promise<boolean> {
    const list = await this.prisma.list.findUnique({
      where: { id: listId },
      include: {
        board: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
      },
    });

    if (!list) {
      throw new NotFoundException('List not found');
    }

    return list.board.isPublic || list.board.members.length > 0;
  }
}
