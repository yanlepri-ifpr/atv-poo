import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProdutoDto } from './dto/create-produto.dto';

const produtoSelect = {
  id: true,
  nome: true,
  preco: true,
  quantidade: true,
  categoria: {
    select: {
      id: true,
      nome: true,
    },
  },
} as const;

@Injectable()
export class ProdutosService {
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.produto.findMany({
      orderBy: { nome: 'asc' },
      select: produtoSelect,
    });
  }

  async buscarUm(id: number) {
    const produto = await this.prisma.produto.findUnique({
      where: { id },
      select: produtoSelect,
    });
    if (!produto) {
      throw new NotFoundException(`Produto ${id} não encontrado`);
    }
    return produto;
  }

  async criar(dados: CreateProdutoDto) {
    const categoria = await this.prisma.categoria.findUnique({
      where: { id: dados.categoriaId },
      select: { id: true },
    });
    if (!categoria) {
      throw new NotFoundException(
        `Categoria ${dados.categoriaId} não encontrada`,
      );
    }
    return this.prisma.produto.create({
      data: dados,
      select: produtoSelect,
    });
  }

  async remover(id: number) {
    await this.buscarUm(id);
    const movimentacoes = await this.prisma.movimentacao.count({
      where: { produtoId: id },
    });
    if (movimentacoes > 0) {
      throw new ConflictException(
        `Produto ${id} possui movimentações registradas`,
      );
    }
    return this.prisma.produto.delete({
      where: { id },
      select: produtoSelect,
    });
  }
}
