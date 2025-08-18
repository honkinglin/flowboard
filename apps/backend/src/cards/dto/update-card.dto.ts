import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateCardDto } from './create-card.dto';
import { IsOptional, IsBoolean } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCardDto extends PartialType(
  OmitType(CreateCardDto, ['listId'] as const),
) {
  @ApiPropertyOptional({
    description: 'Whether the card is completed',
    example: false
  })
  @IsOptional()
  @IsBoolean()
  isCompleted?: boolean;
}
