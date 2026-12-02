import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';
import { MovimentacoesService } from './movimentacoes.service';

@ApiTags('movimentacoes')
@Controller('movimentacoes')
export class MovimentacoesController {
  constructor(private movimentacoes: MovimentacoesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar histórico de movimentações' })
  listar() {
    return this.movimentacoes.listar();
  }

  @Post()
  @ApiOperation({ summary: 'Registrar uma movimentação' })
  criar(@Body() dados: CreateMovimentacaoDto) {
    return this.movimentacoes.criar(dados);
  }
}
