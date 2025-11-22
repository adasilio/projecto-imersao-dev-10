let cardContainer = document.querySelector(".card-container");
let inputBusca = document.querySelector("header input"); // Adicionado seletor para o input de busca
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

// Adicionado evento de 'input' para o campo de busca
inputBusca.addEventListener("input", () => {
    const termoBuscado = inputBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => {
        return (
            dado.nome.toLowerCase().includes(termoBuscado) ||
            dado.descricao.toLowerCase().includes(termoBuscado)
        );
    });
    renderizarCards(dadosFiltrados);
});

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa o container antes de renderizar novos cards
    for (let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>Principal região: ${dado.regiao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

iniciarBusca();