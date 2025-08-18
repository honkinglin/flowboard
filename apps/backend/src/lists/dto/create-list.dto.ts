import { IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateListDto {
  @ApiProperty({
    description: 'List title',
    example: 'To Do'
  })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'List position',
    example: 0
  })
  @IsNumber()
  position: number;

  @ApiProperty({
    description: 'Board ID',
    example: 'clxxxxx'
  })
  @IsNotEmpty()
  @IsString()
  boardId: string;
}
