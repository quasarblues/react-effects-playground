import { useState, useEffect } from "react";

const POKEMON_URL = 'https://pokeapi.co/api/v2/pokemon/';

export default function Pokemon() {
    const [pokemon, setPokemon] = useState({ name: '', sprite: '' });

    async function fetchPokemon() {
        const randNum = Math.floor(Math.random() * 151 + 1);
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randNum}`);
        const jsonResponse = await response.json();
        const pokeName = jsonResponse.name;
        const pokeSprite = jsonResponse.sprites.front_default;
        setPokemon({ name: pokeName, sprite: pokeSprite });
        console.log(jsonResponse);
    }

    useEffect(() => {
        fetchPokemon();
    }, [])

    return (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1>I am {pokemon.name}</h1>
            <img src={pokemon.sprite} alt="Pokemon sprite" />
            <button onClick={fetchPokemon}>New Pokemon</button>
        </div>
    )
}