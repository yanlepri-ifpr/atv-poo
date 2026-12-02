# API de Controle de Estoque

Atividade 01 e 02 — módulos de **Produtos** e **Movimentações** (NestJS + Prisma).

## Estrutura

- `backend/` — API NestJS
- `frontend/` — frontend (não faz parte desta atividade)
- `docker-compose.yml` — banco PostgreSQL

## Configuração e execução

```bash
# na raiz do projeto
docker compose up -d

# no backend
cd backend
cp .env.example .env
npm install
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/api`

Para reiniciar com os dados do seed:

```bash
cd backend
npx prisma migrate reset --force
npm run start:dev
```

## Build

```bash
cd backend
npm run build
```

## Evidências das rotas

Prints da execução das rotas implementadas (Produtos e Movimentações), incluindo casos de erro de cada módulo. As requisições usadas estão em [`backend/requests.http`](./backend/requests.http).

### Produtos

#### `GET /produtos` — listar produtos
![GET /produtos](./backend/prints/get-produtos.png)

#### `GET /produtos/:id` — buscar produto por id
![GET /produtos/:id](./backend/prints/get-produtos-id.png)

#### `GET /produtos/:id` — produto inexistente (404)
![GET /produtos/999 - 404](./backend/prints/get-produtos-inexistente.png)

#### `GET /produtos/:id` — id não numérico (400)
![GET /produtos/abc - 400](./backend/prints/get-produtos-id-nao-numerico.png)

#### `POST /produtos` — cadastrar produto
![POST /produtos](./backend/prints/post-produtos.png)

#### `POST /produtos` — categoria inexistente (404)
![POST /produtos categoria inexistente - 404](./backend/prints/post-produtos-categoria-inexistente.png)

#### `POST /produtos` — campo obrigatório ausente / sem preço (400)
![POST /produtos sem preco - 400](./backend/prints/post-produtos-sem-preco.png)

#### `POST /produtos` — campo extra não permitido (400)
![POST /produtos campo extra - 400](./backend/prints/post-produtos-campo-extra.png)

#### `DELETE /produtos/:id` — remover produto sem movimentações
![DELETE /produtos/:id](./backend/prints/delete-produtos.png)

#### `DELETE /produtos/:id` — produto com movimentações (409)
![DELETE /produtos/:id conflito - 409](./backend/prints/delete-produtos-conflito.png)

### Movimentações

#### `GET /movimentacoes` — listar histórico
![GET /movimentacoes](./backend/prints/get-movimentacoes.png)

#### `POST /movimentacoes` — registrar entrada
![POST /movimentacoes entrada](./backend/prints/post-movimentacoes.png)

#### `POST /movimentacoes` — registrar saída
![POST /movimentacoes saída](./backend/prints/post-movimentacoes-saida-refri.png)

#### `GET /produtos/:id` — estoque após movimentação
![GET /produtos estoque após movimentação](./backend/prints/get-produtos-estoque-deduzido.png)

#### `POST /movimentacoes` — estoque insuficiente (400)
![POST /movimentacoes estoque insuficiente - 400](./backend/prints/post-produtos-estoque-insuficiente.png)
