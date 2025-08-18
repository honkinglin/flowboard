import { IsString, IsOptional, IsNumber, IsNotEmpty, IsDateString, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCardDto {
  @ApiProperty({
    description: 'Card title',
    example: 'Implement user authentication'
  })
  @IsString()
  title: string;

  @ApiPropertyOptional({
    description: 'Card description',
    example: 'Add JWT-based authentication with login and registration'
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Card position in the list',
    example: 0
  })
  @IsNumber()
  position: number;

  @ApiProperty({
    description: 'List ID',
    example: 'clxxxxx'
  })
  @IsNotEmpty()
  @IsString()
  listId: string;

  @ApiPropertyOptional({
    description: 'Assignee user ID',
    example: 'clxxxxx'
  })
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  assigneeId?: string;

  @ApiPropertyOptional({
    description: 'Due date',
    example: '2024-12-31T23:59:59.000Z'
  })
  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
