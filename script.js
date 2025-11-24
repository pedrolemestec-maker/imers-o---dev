let cardContainer = document.querySelector("main");
let dados = [];

window.addEventListener("DOMContentLoaded", iniciarBusca);

const campoBusca = document.querySelector("#campo-busca");
campoBusca.addEventListener("input", realizarBusca);

async function iniciarBusca() {    
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function realizarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(item => 
        item.nome.toLowerCase().includes(termoBusca) || 
        item.descricao.toLowerCase().includes(termoBusca));
    renderizarCards(dadosFiltrados);
}

function renderizarCards(lista) {
    cardContainer.innerHTML = "";
    for (let item of lista) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${item.nome}</h2>
        <p>${item.descricao}</p>
        <a href="${item.link}" target="_blank">Assistir no YouTube</a>
        `;
        cardContainer.appendChild(article);
    }
 }
 