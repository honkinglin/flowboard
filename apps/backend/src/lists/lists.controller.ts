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
import { ListsService } from './lists.service';
import { CreateListDto } from './dto/create-list.dto';
import { UpdateListDto } from './dto/update-list.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User, List } from '@flowboard/types';

@ApiTags('Lists')
@Controller('lists')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ListsController {
  constructor(private readonly listsService: ListsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new list' })
  @ApiResponse({
    status: 201,
    description: 'List successfully created',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  async create(
    @Body() createListDto: CreateListDto,
    @CurrentUser() user: User,
  ): Promise<List> {
    return this.listsService.create(createListDto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all lists for a board' })
  @ApiQuery({
    name: 'boardId',
    description: 'Board ID',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'List of lists',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - no access to board',
  })
  async findAll(
    @Query('boardId') boardId: string,
    @CurrentUser() user: User,
  ): Promise<List[]> {
    return this.listsService.findAll(boardId, user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a list by ID' })
  @ApiParam({
    name: 'id',
    description: 'List ID',
  })
  @ApiResponse({
    status: 200,
    description: 'List details',
  })
  @ApiResponse({
    status: 404,
    description: 'List not found',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - no access to list',
  })
  async findOne(@Param('id') id: string, @CurrentUser() user: User): Promise<List> {
    return this.listsService.findOne(id, user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a list' })
  @ApiParam({
    name: 'id',
    description: 'List ID',
  })
  @ApiResponse({
    status: 200,
    description: 'List successfully updated',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'List not found',
  })
  async update(
    @Param('id') id: string,
    @Body() updateListDto: UpdateListDto,
    @CurrentUser() user: User,
  ): Promise<List> {
    return this.listsService.update(id, updateListDto, user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a list' })
  @ApiParam({
    name: 'id',
    description: 'List ID',
  })
  @ApiResponse({
    status: 200,
    description: 'List successfully deleted',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'List not found',
  })
  async remove(@Param('id') id: string, @CurrentUser() user: User): Promise<void> {
    return this.listsService.remove(id, user.id);
  }
}
