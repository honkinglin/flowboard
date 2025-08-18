import { IsString, IsOptional, IsBoolean, IsHexColor } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBoardDto {
  @ApiProperty({
    description: 'Board title',
    example: 'My Project Board'
  })
  @IsString()
  title: string;

  @ApiPropertyOptional({
    description: 'Board description',
    example: 'A project management board for tracking tasks'
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Board color in hex format',
    example: '#3B82F6',
    default: '#3B82F6'
  })
  @IsOptional()
  @IsString()
  color?: string;

  @ApiPropertyOptional({
    description: 'Whether the board is public',
    example: false,
    default: false
  })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}
