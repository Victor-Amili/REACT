import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

function Pokemon() {

    //  state for the api
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // search state
    const [pokemonName, setPokemonName] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [species, setSpecies] = useState(null);
    const [locations, setLocations] = useState([]);

    // use-effect updte the state
    useEffect(() => {

        if (!searchTerm) return;

        setLoading(true);
        setError(null);

        // 1️⃣ MAIN POKEMON DATA
        fetch(`https://pokeapi.co/api/v2/pokemon/${searchTerm}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error("Failed to fetch Pokémon data");
                }
                return res.json();
            })
            .then(data => {
                setPokemon(data);

                // 2️⃣ FETCH SPECIES INFO
                return fetch(`https://pokeapi.co/api/v2/pokemon-species/${searchTerm}`);
            })
            .then(res => res.json())
            .then(speciesData => {
                setSpecies(speciesData);

                // 3️⃣ FETCH LOCATIONS
                return fetch(`https://pokeapi.co/api/v2/pokemon/${searchTerm}/encounters`);
            })
            .then(res => res.json())
            .then(locationData => {
                setLocations(locationData);
                setLoading(false);
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });

    }, [searchTerm]);
    // FUNCTION TO HANDLE SEARCH
    const handleSearch = () => {
        setSearchTerm(pokemonName);
    };

    if (loading) {
        return <p>Pokémon Data is Loading ...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className='container'>

            <h1>Pokémon Search</h1>

            {/* SEARCH INPUT */}
            <input
                type="text"
                placeholder="Enter Pokémon name..."
                value={pokemonName}
                onChange={(e) => setPokemonName(e.target.value)}
            />

            <button onClick={handleSearch}>Search</button>

            {/* DISPLAY POKÉMON DATA */}
            {pokemon && (
                <div>
                    <h2>{pokemon.name.toUpperCase()}</h2>

                    <img
                        src={pokemon.sprites.front_default}
                        alt={pokemon.name}
                    />

                    <p><strong>Height: </strong> {pokemon.height + "ft"}</p>
                    <p><strong>Weight: </strong> {pokemon.weight + "lbs"}</p>

                    <p>
                        <strong>Stats: </strong>
                        {pokemon.stats
                            .slice(0, 5)
                            .map(stat => stat.stat.name)
                            .join(", ")}
                    </p>


                    <p>
                        <strong>Top 5 Moves: </strong>
                        {pokemon.moves
                            .slice(0, 5)
                            .map(move => move.move.name)
                            .join(", ")}
                    </p>

                    <p><strong>Types: </strong>
                        {pokemon.types.map(type => type.type.name).join(", ")}
                    </p>

                    <p><strong>Abilities: </strong>
                        {pokemon.abilities.map(ability => ability.ability.name).join(", ")}
                    </p>

                </div>
            )}

            {species && (
                <div>
                    <h3>Species Info</h3>

                    <p><strong>Habitat:</strong> {species.habitat?.name}</p>

                    <p><strong>Capture Rate:</strong> {species.capture_rate}</p>

                    <p><strong>Description:</strong> {
                        species.flavor_text_entries
                            .find(entry => entry.language.name === "en")
                            ?.flavor_text
                    }</p>
                </div>
            )}

            {locations.length > 0 && (
                <div>
                    <h3>Encounter Locations</h3>
                    {locations.slice(0, 5).map(location => (
                        <li key={location.location_area.name}>
                            {location.location_area.name}
                        </li>
                    ))}
                </div>
            )}

        </div>
    );
}

export default Pokemon;