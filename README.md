# Base de Conhecimento: Programação

Este projeto é uma pequena aplicação web estática que funciona como uma base de conhecimento sobre tecnologias de programação. O objetivo é apresentar uma lista de linguagens, frameworks e ferramentas, permitindo ao usuário fazer buscas por nome e visualizar informações detalhadas de cada item.

## Arquivos do projeto

- `index.html`
  - Estrutura principal da página.
  - Contém o cabeçalho com o campo de busca e o botão de pesquisa.
  - Inclui a área onde os cards são exibidos e o rodapé com links.
  - Importa `styles.css` para o estilo e `script.js` para a lógica de busca.

- `styles.css`
  - Define o visual da aplicação, incluindo o layout do cabeçalho, cards e rodapé.
  - Usa variáveis CSS para gerenciar as cores do tema escuro.
  - Inclui regras responsivas para telas menores.

- `script.js`
  - Faz o carregamento do arquivo `data.json` usando `fetch`.
  - Armazena os dados em memória e renderiza cards com base nos itens carregados.
  - Implementa a função `iniciarBusca()` que filtra os itens por nome, usando o valor digitado pelo usuário.
  - Renderiza resultados dinâmicos na página e exibe mensagens quando não há itens ou ocorre erro.

- `data.json`
  - Contém um array de objetos JSON com informações sobre tecnologias de programação.
  - Cada objeto tem campos como `nome`, `descricao`, `data_criacao`, `criador`, `link` e `tags`.
  - Serve como fonte de dados para a aplicação.

## Como usar

1. Abra `index.html` em um navegador.
2. Digite um termo de busca no campo de pesquisa, como `JavaScript`, `Python`, `React` ou `Docker`.
3. Clique em `Buscar` para filtrar os cards exibidos.
4. Clique no link `Saiba mais` de cada card para visitar o site oficial da tecnologia.

## Objetivo

Criar uma experiência simples e interativa para pesquisa de tecnologias de programação usando apenas HTML, CSS e JavaScript. O projeto demonstra:

- Consumo de dados JSON local.
- Renderização dinâmica de conteúdo DOM.
- Busca e filtragem de itens.
- Layout responsivo.

## Observações

- A aplicação é totalmente estática e não requer servidor back-end para funcionar, desde que o browser permita o carregamento de arquivos locais ou o projeto seja servido por um servidor HTML simples.
- O arquivo `data.json` pode ser estendido com novas tecnologias, mantendo o mesmo formato dos objetos.
