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
import { BoardsService } from './boards.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User, Board, Role } from '@flowboard/types';

@ApiTags('Boards')
@Controller('boards')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new board' })
  @ApiResponse({
    status: 201,
    description: 'Board successfully created',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  async create(
    @Body() createBoardDto: CreateBoardDto,
    @CurrentUser() user: User,
  ): Promise<Board> {
    return this.boardsService.create(createBoardDto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all boards accessible to the user' })
  @ApiResponse({
    status: 200,
    description: 'List of boards',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  async findAll(@CurrentUser() user: User): Promise<Board[]> {
    return this.boardsService.findAll(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a board by ID' })
  @ApiParam({
    name: 'id',
    description: 'Board ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Board details',
  })
  @ApiResponse({
    status: 404,
    description: 'Board not found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  async findOne(
    @Param('id') id: string,
    @CurrentUser() user: User,
  ): Promise<Board> {
    return this.boardsService.findOne(id, user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a board' })
  @ApiParam({
    name: 'id',
    description: 'Board ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Board successfully updated',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Board not found',
  })
  async update(
    @Param('id') id: string,
    @Body() updateBoardDto: UpdateBoardDto,
    @CurrentUser() user: User,
  ): Promise<Board> {
    return this.boardsService.update(id, updateBoardDto, user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a board' })
  @ApiParam({
    name: 'id',
    description: 'Board ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Board successfully deleted',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Board not found',
  })
  async remove(@Param('id') id: string, @CurrentUser() user: User): Promise<void> {
    return this.boardsService.remove(id, user.id);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Add a member to the board' })
  @ApiParam({
    name: 'id',
    description: 'Board ID',
  })
  @ApiResponse({
    status: 201,
    description: 'Member successfully added',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 404,
    description: 'Board or user not found',
  })
  @ApiResponse({
    status: 409,
    description: 'User is already a member',
  })
  async addMember(
    @Param('id') boardId: string,
    @Body() body: { userEmail: string; role: Role },
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.boardsService.addMember(
      boardId,
      body.userEmail,
      body.role,
      user.id,
    );
  }

  @Delete(':id/members/:memberId')
  @ApiOperation({ summary: 'Remove a member from the board' })
  @ApiParam({
    name: 'id',
    description: 'Board ID',
  })
  @ApiParam({
    name: 'memberId',
    description: 'Member ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Member successfully removed',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  async removeMember(
    @Param('id') boardId: string,
    @Param('memberId') memberId: string,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.boardsService.removeMember(boardId, memberId, user.id);
  }

  @Patch(':id/members/:memberId/role')
  @ApiOperation({ summary: 'Update member role' })
  @ApiParam({
    name: 'id',
    description: 'Board ID',
  })
  @ApiParam({
    name: 'memberId',
    description: 'Member ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Member role successfully updated',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  async updateMemberRole(
    @Param('id') boardId: string,
    @Param('memberId') memberId: string,
    @Body() body: { role: Role },
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.boardsService.updateMemberRole(
      boardId,
      memberId,
      body.role,
      user.id,
    );
  }
}
