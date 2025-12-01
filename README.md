# Libraria - E-commerce de Livros

Uma aplicação de e-commerce para venda de livros desenvolvida com React, TypeScript, Node.js e Prisma.

## 📋 Pré-requisitos

- Node.js (v18 ou superior)
- npm ou yarn
- Banco de dados SQLite (já incluído no projeto)

## 🚀 Instalação e Execução

### Backend

1. Navegue até o diretório do backend:

```bash
cd backend
```

1. Instale as dependências:

```bash
npm install
```

1. Execute as migrações do banco de dados:

```bash
npx prisma migrate dev
```

1. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O backend estará rodando em `http://localhost:3001`

### Frontend

1. Abra um novo terminal e navegue até o diretório do frontend:

```bash
cd frontend
```

1. Instale as dependências:

```bash
npm install
```

1. Crie o arquivo de ambiente:

```bash
cp .env.example .env
```

1. Configure a variável de ambiente no arquivo `.env`:

```bash
VITE_API_URL=http://localhost:3001
```

1. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

## 📚 Funcionalidades

- **Catálogo de Livros**: Navegação por página com mais de 270.000 livros
- **Busca e Filtros**: Filtre por categoria, faixa de preço e ordenação
- **Detalhes do Livro**: Visualização completa das informações do livro
- **Carrinho de Compras**: Adicione, remova e ajuste quantidades
- **Checkout**: Processo final de compra com resumo do pedido
- **Design Responsivo**: Interface adaptável para desktop e mobile

## 🛠️ Tecnologias Utilizadas

### Backend

- Node.js
- TypeScript
- Hono (framework web)
- Prisma (ORM)
- SQLite (banco de dados)

### Frontend

- React 18
- TypeScript
- TailwindCSS
- React Query
- Framer Motion
- React Router
- Lucide Icons

## 📁 Estrutura do Projeto

```
api_books/
├── backend/
│   ├── src/
│   │   ├── routes/     # Rotas da API
│   │   ├── lib/        # Bibliotecas auxiliares
│   │   └── types/      # Tipos TypeScript
│   ├── prisma/
│   │   └── schema.prisma  # Schema do banco de dados
│   └── dev.db         # Banco de dados SQLite
└── frontend/
    ├── src/
    │   ├── components/ # Componentes React
    │   ├── context/    # Contextos da aplicação
    │   ├── pages/      # Páginas da aplicação
    │   ├── types/      # Tipos TypeScript
    │   └── lib/        # Utilitários
    └── public/         # Arquivos estáticos
```

## 📝 Observações

- Os preços dos livros são gerados dinamicamente no frontend
- A aplicação utiliza paginação no backend para melhor performance
- O banco de dados já vem pré-populado com livros de exemplo