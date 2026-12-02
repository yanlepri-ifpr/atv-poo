import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { ProdutosService } from './produtos.service';

@ApiTags('produtos')
@Controller('produtos')
export class ProdutosController {
  constructor(private produtos: ProdutosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar produtos ordenados por nome' })
  listar() {
    return this.produtos.listar();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar um produto pelo id' })
  buscarUm(@Param('id', ParseIntPipe) id: number) {
    return this.produtos.buscarUm(id);
  }

  @Post()
  @ApiOperation({ summary: 'Cadastrar um produto' })
  criar(@Body() dados: CreateProdutoDto) {
    return this.produtos.criar(dados);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover um produto sem movimentações' })
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.produtos.remover(id);
  }
}
