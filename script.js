// Load Pokemon list when the page loads
window.addEventListener("load", fetchPokemonList);

async function fetchPokemonList() {
  try {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151"); // Getting first 151 Pokemon
    if (!response.ok) {
      throw new Error("Network response was not ok " + response.statusText);
    }
    const data = await response.json();
    const select = document.getElementById("pokemonSelect");

    data.results.forEach((pokemon) => {
      const option = document.createElement("option");
      option.value = pokemon.name;
      option.textContent =
        pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
      select.appendChild(option);
    });
  } catch (error) {
    console.error("Error fetching Pokemon list:", error);
  }
}

async function fetchSelectedPokemon() {
  try {
    const pokemonName = document.getElementById("pokemonSelect").value;
    if (!pokemonName) {
      alert("Please select a Pokemon");
      return;
    }

    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok " + response.statusText);
    }

    const data = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement = document.getElementById("pokemonSprite");
    imgElement.src = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    console.error("Error fetching Pokemon data:", error);
    alert("Error loading Pokemon data. Please try again.");
  }
}
