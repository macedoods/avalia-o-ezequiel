let carta1 = null;
let carta2 = null;
let bloqueado = false;
let paresEncontrados = 0;
const totalPares = 10;
let timer = null;
let tempoDecorrido = 0;
let nomeJogador = '';

const fimDoJogo = document.getElementById('pontucao')
const telaInicial = document.getElementById('telaInicial');
const telaJogo = document.getElementById('telaJogo');
const topoJogo = document.getElementById('topoJogo');
const telaFinal = document.getElementById('telaFinal');

function formatarTempo(s) {
    const min = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
}
async function buscarPokemonsAleatorios(quantidade) {
    const ids = new Set();
    while (ids.size < quantidade) {
        ids.add(Math.floor(Math.random() * 151) + 1);
    }

    const pokemons = [];
    for (const id of ids) {
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const dados = await resposta.json();

        pokemons.push({
            id: dados.id,
            name: dados.name,
            imagem: dados.sprites.other['official-artwork'].front_default,
            tipo: dados.types[0].type.name,
        });
    }
    return pokemons;
}
function renderizarCartas(pokemons) {
    const areaResultado = document.getElementById('cartas');
    areaResultado.innerHTML = '';
    
    const personagensEmbaralhados = [...pokemons, ...pokemons].sort(() => Math.random() - 0.5);

    personagensEmbaralhados.forEach(personagem => {
        const card = document.createElement('div');
        
        card.classList.add('card', 'card-virada'); 
        card.dataset.key = personagem.id;

        card.innerHTML = `
            <img loading="lazy" src="${personagem.imagem}" alt="${personagem.name}">
            <h3>${personagem.name}</h3>
            <span class="badge-tipo"><h3>${personagem.tipo}</h3></span>
        `;

        areaResultado.appendChild(card);
        
        const tipagem = card.querySelector('.badge-tipo');
        switch (String(personagem.tipo)) {
            case 'grass':
                tipagem.style.color = '#07966A';
                break;
            case 'fire':
                tipagem.style.color = '#DC2625';
                break;
            case 'water':
                tipagem.style.color = '#2563EC';
                break;
            case 'electric':
                tipagem.style.color = '#FBBF2B';
                break;
            case 'normal':
                tipagem.style.color = '#F0F3FA';
                break;
            case 'ghost':
                tipagem.style.color = '#4537CC';
                break;
            case 'bug':
                tipagem.style.color = '#D0FAE6';
                break;
            case 'poison':
                tipagem.style.color = '#A855F7';
                break;
            case 'ground':
                tipagem.style.color = '#A66D4E';
                break;
            case 'fairy':
                tipagem.style.color = '#F9A8D4';
                break;
            case 'fighting':
                tipagem.style.color = '#F87171';
                break;
            case 'psychic':
                tipagem.style.color = '#F472B6';
                break;
            case 'rock':
                tipagem.style.color = '#A8A29E';
                break;
            case 'dragon':
                tipagem.style.color = '#9170df';
                break;
            case 'ice':
                tipagem.style.color = '#9DFFFA';
                break;
        }
    });
}