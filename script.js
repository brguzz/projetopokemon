const nomeElemento = document.getElementById('pokemon-name');
const imagemElemento = document.getElementById('pokemon-image');
const heightElement = document.getElementById('pokemon-height');
const weightElement = document.getElementById('pokemon-weight');
const typesElement = document.getElementById('pokemon-types');
const changeBtn = document.getElementById('btn-trocar');



async function buscarPokemon(id) {
    
    nomeElemento.textContent = 'Carregando...';
    imagemElemento.src = ''; 
    heightElement.textContent = 'Altura: ...';
    weightElement.textContent = 'Peso: ...';
    typesElement.textContent = 'Tipo(s): ...';

    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

    try {
        const response = await fetch(url);
        const dados = await response.json();


        nomeElemento.textContent = dados.name;
        imagemElemento.src = dados.sprites.front_default;
        imagemElemento.alt = "Imagem do " + dados.name;

        
        heightElement.textContent = `Altura: ${dados.height / 10} m`;
        weightElement.textContent = `Peso: ${dados.weight / 10} kg`;


        const types = dados.types.map( typeInfo => typeInfo.type.name );
        
        
        typesElement.textContent = `Tipo(s): ${types.join(', ')}`;


    } catch (erro) {
        console.error('Ops, algo deu errado:', erro);
        nomeElemento.textContent = "Pokémon não encontrado!";
    }
}


function buscarPokemonAleatorio() {
    
    const randomId = Math.floor( Math.random() * 905 ) + 1;
    
    buscarPokemon(randomId);
}


changeBtn.addEventListener('click', buscarPokemonAleatorio);



buscarPokemon(1);