import { ApiProperty } from '@nestjs/swagger';
import { TipoMovimentacao } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsDefined, IsEnum, IsInt, IsPositive } from 'class-validator';

export class CreateMovimentacaoDto {
  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsDefined({ message: 'O produtoId é obrigatório' })
  @IsInt({ message: 'O produtoId deve ser inteiro' })
  produtoId!: number;

  @ApiProperty({ enum: TipoMovimentacao, example: TipoMovimentacao.ENTRADA })
  @IsDefined({ message: 'O tipo é obrigatório' })
  @IsEnum(TipoMovimentacao, {
    message: 'O tipo deve ser ENTRADA ou SAIDA',
  })
  tipo!: TipoMovimentacao;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsDefined({ message: 'A quantidade é obrigatória' })
  @IsInt({ message: 'A quantidade deve ser inteira' })
  @IsPositive({ message: 'A quantidade deve ser maior que zero' })
  quantidade!: number;
}
