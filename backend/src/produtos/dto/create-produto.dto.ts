import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDefined,
  IsInt,
  IsNumber,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateProdutoDto {
  @ApiProperty({ example: 'Refrigerante 2L' })
  @IsString({ message: 'O nome deve ser um texto' })
  @IsDefined({ message: 'O nome é obrigatório' })
  @MinLength(2, { message: 'O nome precisa ter ao menos 2 caracteres' })
  nome!: string;

  @ApiProperty({ example: 8.5 })
  @Type(() => Number)
  @IsDefined({ message: 'O preço é obrigatório' })
  @IsNumber({}, { message: 'O preço deve ser numérico' })
  @IsPositive({ message: 'O preço deve ser maior que zero' })
  preco!: number;

  @ApiProperty({ example: 20 })
  @Type(() => Number)
  @IsDefined({ message: 'A quantidade é obrigatória' })
  @IsInt({ message: 'A quantidade deve ser inteira' })
  @Min(0, { message: 'A quantidade deve ser maior ou igual a zero' })
  quantidade!: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsDefined({ message: 'O categoriaId é obrigatório' })
  @IsInt({ message: 'O categoriaId deve ser inteiro' })
  categoriaId!: number;
}
