import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { CardsService } from './cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { MoveCardDto } from './dto/move-card.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User, Card } from '@flowboard/types';

@ApiTags('Cards')
@Controller('cards')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new card' })
  @ApiResponse({
    status: 201,
    description: 'Card successfully created',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  async create(
    @Body() createCardDto: CreateCardDto,
    @CurrentUser() user: User,
  ): Promise<Card> {
    return this.cardsService.create(createCardDto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all cards for a list' })
  @ApiQuery({
    name: 'listId',
    description: 'List ID',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'List of cards',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - no access to list',
  })
  async findAll(
    @Query('listId') listId: string,
    @CurrentUser() user: User,
  ): Promise<Card[]> {
    return this.cardsService.findAll(listId, user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a card by ID' })
  @ApiParam({
    name: 'id',
    description: 'Card ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Card details',
  })
  @ApiResponse({
    status: 404,
    description: 'Card not found',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - no access to card',
  })
  async findOne(@Param('id') id: string, @CurrentUser() user: User): Promise<Card> {
    return this.cardsService.findOne(id, user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a card' })
  @ApiParam({
    name: 'id',
    description: 'Card ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Card successfully updated',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Card not found',
  })
  async update(
    @Param('id') id: string,
    @Body() updateCardDto: UpdateCardDto,
    @CurrentUser() user: User,
  ): Promise<Card> {
    return this.cardsService.update(id, updateCardDto, user.id);
  }

  @Patch(':id/move')
  @ApiOperation({ summary: 'Move a card to a different list or position' })
  @ApiParam({
    name: 'id',
    description: 'Card ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Card successfully moved',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Card not found',
  })
  async move(
    @Param('id') id: string,
    @Body() moveCardDto: MoveCardDto,
    @CurrentUser() user: User,
  ): Promise<Card> {
    return this.cardsService.move(id, moveCardDto, user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a card' })
  @ApiParam({
    name: 'id',
    description: 'Card ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Card successfully deleted',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Card not found',
  })
  async remove(@Param('id') id: string, @CurrentUser() user: User): Promise<void> {
    return this.cardsService.remove(id, user.id);
  }
}
