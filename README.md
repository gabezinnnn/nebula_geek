# Nébula Geek

## Descrição
O Nébula Geek é um site de uma loja de produtos geek, como action figures, miniaturas, estátuas e edições especiais. Possui uma página para visualizar os produtos e um painel administrativo para cadastrar, editar e excluir produtos.

## Tecnologias utilizadas
- HTML
- CSS
- JavaScript
- Node.js
- Express
- MySQL

## Como instalar e executar

1. Instale o Node.js e o MySQL.

2. Abra o MySQL e execute o arquivo `backend/schema.sql` para criar o banco de dados.

3. Abra o terminal na pasta `backend` e instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor:

   ```bash
   npm run dev
   ```

5. Abra o arquivo `frontend/index.html` no navegador para acessar o site.

## Observação
O servidor utiliza a porta 3000 e espera encontrar o banco de dados `db_geekstore` no MySQL, com usuário `root` e senha vazia, conforme a configuração atual do projeto.

## Autor
Projeto Nébula Geek.