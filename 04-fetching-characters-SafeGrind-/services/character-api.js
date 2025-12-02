import { createPlayer } from "../constants/player.js";
export async function fetchCharacters() {
  // Fetch 20 characters from the api
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  const data = await response.json();

  // Fetch the info from the characters
  const pokeDetails = await Promise.all(
    data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url);
      const info = await res.json();

      return createPlayer(
        info.name,
        0,
        info.stats[1].base_stat,
        info.stats[3].base_stat,
        info.stats[2].base_stat,
        info.sprites.front_default
      );
    })
  );
  return pokeDetails;
}

export function renderCharacter(character){
    return`
    <div class="character-card">
        <img src="${character.imageSource}" class="character-img">
        <h2>${character.playerUserName}</h2>
        <p>Res: ${character.stats.resilience}</p>
        <p>Exh: ${character.stats.exhaustion}</p>
        <p>Def: ${character.stats.defense}</p>
    </div>
    `;
}
export function renderCharacterList(characters){
    return characters.map(renderCharacter).join("");
}
