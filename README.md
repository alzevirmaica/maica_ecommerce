🐾 PetShop E-commerce

Aplicação de e-commerce desenvolvida em React + TypeScript para um petshop, com listagem de produtos, detalhamento e carrinho de compras.
O projeto foi criado com foco em simplicidade e didática, integrando conceitos de Context API, React Hooks e consumo de API com axios.

🚀 Tecnologias utilizadas

React (Vite)

TypeScript

React Router DOM

Context API

Axios

TailwindCSS

React Hot Toast

React Icons

📦 Funcionalidades
🏠 Página Inicial (Home)

Exibe a listagem de produtos disponíveis.

Cada produto possui imagem, título e preço.

Botão para adicionar ao carrinho.

Redirecionamento para a página de detalhes do produto.

🛒 Carrinho (Cart)

Exibe todos os produtos adicionados ao carrinho.

Permite aumentar ou diminuir a quantidade de itens.

Atualiza automaticamente o valor total da compra.

Caso o carrinho esteja vazio, exibe uma mensagem com botão para voltar aos produtos.

🧠 Contexto de Carrinho

Gerenciado pelo arquivo CartContext.tsx, o contexto é responsável por:

Armazenar os itens no carrinho.

Calcular o valor total.

Adicionar e remover produtos.

Persistir a lógica de negócios em um único local.

⚙️ Como rodar o projeto
1️⃣ Clonar o repositório
git clone https://github.com/seuusuario/petshop-ecommerce.git
cd petshop-ecommerce

2️⃣ Instalar dependências
npm install

3️⃣ Executar o projeto
npm run dev


A aplicação estará disponível em:
👉 http://localhost:5173
