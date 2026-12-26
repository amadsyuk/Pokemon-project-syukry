export const roster = [
  { id: 1, name: "Bulbasaur", type: "Grass",
    description: "A Grass-type starter Pokémon." },
  { id: 4, name: "Charmander", type: "Fire", 
    description: "A Fire-type starter Pokémon." },
  { id: 7, name: "Squirtle", type: "Water", 
    description: "A Water-type starter Pokémon." },
  { id: 25, name: "Pikachu", type: "Electric", 
    description: "An Electric-type Pokémon." },
  { id: 74, name: "Geodude", type: "Rock", 
    description: "A Rock-type Pokémon." },
  { id: 133, name: "Eevee", type: "Normal", 
    description: "A Normal-type Pokémon that can evolve into many different forms." },
  { id: 37, name: "Vulpix", type: "Fire", 
    description: "A Fire-type Pokémon with six curled tails." },
  { id: 54, name: "Psyduck", type: "Water", 
    description: "A Water-type Pokémon that is always getting headaches." },
  { id: 96, name: "Drowzee", type: "Psychic", 
   description: "A Psychic-type Pokémon." },
];

export function artworkUrl(id){
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export default roster;