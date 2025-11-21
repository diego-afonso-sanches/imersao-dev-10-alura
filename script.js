const cardContainer = document.querySelector(".card-container");
const inputBusca = document.querySelector("#input-busca");

let dados = [];

// Função para carregar os dados do JSON e renderizar todos os cards inicialmente.
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        if (!resposta.ok) {
            throw new Error(`Erro HTTP! Status: ${resposta.status}`);
        }
        dados = await resposta.json();
        console.log("Dados carregados com sucesso. Total de itens:", dados.length);
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardContainer.innerHTML = "<p>Não foi possível carregar os dados. Por favor, verifique o console para mais detalhes.</p>";
    }
}

function iniciarBusca() {
    console.log("Função iniciarBusca acionada.");
    if (dados.length === 0) {
        console.warn("Dados ainda não foram carregados. Tente novamente em breve.");
        cardContainer.innerHTML = "<p>Aguarde, os dados ainda estão sendo carregados...</p>";
        return; // Sai da função se os dados não estiverem prontos
    }

    const termoBusca = inputBusca.value.toLowerCase().trim(); // Adicionado .trim() para remover espaços em branco
    console.log("Termo de busca:", termoBusca);
    
    const dadosFiltrados = dados.filter(dado => {
        // Verifica se o termo de busca está no nome da linguagem
        return dado.nome.toLowerCase().includes(termoBusca);
    });

    console.log("Dados filtrados. Total de itens encontrados:", dadosFiltrados.length);
    renderizarCards(dadosFiltrados);
}

function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa o container antes de adicionar novos cards
    if (cardsParaRenderizar.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum resultado encontrado para a sua busca.</p>";
        console.log("Nenhum card para renderizar.");
        return;
    }
    for (let dado of cardsParaRenderizar) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p><strong>Ano de criação:</strong> ${dado.data_criacao} | <strong>Criador:</strong> ${dado.criador}</p>
            <p>${dado.descricao}</p>            
            <a href="${dado.link}" target="_blank"><strong>Saiba mais</strong></a>
        `;
        cardContainer.appendChild(article);
    }    
    console.log("Renderizando", cardsParaRenderizar.length, "cards.");
}

// Carrega os dados assim que o script é executado.
carregarDados();