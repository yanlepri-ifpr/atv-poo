import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TipoMovimentacao } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';

const movimentacaoSelect = {
  id: true,
  tipo: true,
  quantidade: true,
  criadoEm: true,
  produto: {
    select: {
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
    },
  },
} as const;

@Injectable()
export class MovimentacoesService {
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.movimentacao.findMany({
      orderBy: { criadoEm: 'desc' },
      select: movimentacaoSelect,
    });
  }

  async criar(dados: CreateMovimentacaoDto) {
    return this.prisma.$transaction(async (tx) => {
      const produto = await tx.produto.findUnique({
        where: { id: dados.produtoId },
        select: { id: true, quantidade: true },
      });

      if (!produto) {
        throw new NotFoundException(
          `Produto ${dados.produtoId} não encontrado`,
        );
      }

      if (
        dados.tipo === TipoMovimentacao.SAIDA &&
        dados.quantidade > produto.quantidade
      ) {
        throw new BadRequestException(
          `Estoque insuficiente. Disponível: ${produto.quantidade}, solicitado: ${dados.quantidade}`,
        );
      }

      const delta =
        dados.tipo === TipoMovimentacao.ENTRADA
          ? dados.quantidade
          : -dados.quantidade;

      await tx.produto.update({
        where: { id: produto.id },
        data: { quantidade: { increment: delta } },
      });

      return tx.movimentacao.create({
        data: {
          produtoId: dados.produtoId,
          tipo: dados.tipo,
          quantidade: dados.quantidade,
        },
        select: movimentacaoSelect,
      });
    });
  }
}
