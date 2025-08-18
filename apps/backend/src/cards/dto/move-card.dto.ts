import { IsNotEmpty, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MoveCardDto {
  @ApiProperty({
    description: 'Target list ID',
    example: 'clxxxxx'
  })
  @IsNotEmpty()
  @IsString()
  listId: string;

  @ApiProperty({
    description: 'New position in the target list',
    example: 0
  })
  @IsNumber()
  position: number;
}
