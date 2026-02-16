const search = document.getElementById("searchField");
const addBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("container");

addBtn.addEventListener("click", async () => {
  const searchedPokemon = search.value.trim().toLowerCase();
  search.value = "";
  const url = `/api/pokemon/${searchedPokemon}`;
  console.log("Söker efter:", searchedPokemon);
  try {
    resultDiv.innerHTML = "";
    const response = await fetch(url);
    if (!response.ok) throw new Error("Pokemon hittades inte hos clienten");
    const data = await response.json();

    const pokemonName = data.name;
    const pokemonId = data.id;
    const pokemonType = data.type;
    const pokemonHeight = data.height;
    const pokemonWeight = data.weight;
    const pokemonImg = data.sprites.front_default;

    const imgElement = document.createElement("img");
    imgElement.src = pokemonImg;
    resultDiv.appendChild(imgElement);
    console.log("Skapat img element");

    const pokeHeader = document.createElement("h2");
    pokeHeader.textContent = pokemonName.charAt(0).toUpperCase() + pokemonName.slice(1);
    resultDiv.appendChild(pokeHeader);
    console.log("Skapat h2 element");

    const pokeId = document.createElement("p");
    pokeId.classList.add("pokemon-id");
    pokeId.textContent = `Id: ${pokemonId}`;
    resultDiv.appendChild(pokeId);
    console.log("Skapat h3 element");

    const pokeType = document.createElement("p");
    pokeType.classList.add("pokemon-type");
    pokeType.textContent = `Type: ${pokemonType}`;
    resultDiv.appendChild(pokeType);
    console.log("Skapat p pokemon-type");

    const pokeHeight = document.createElement("p");
    pokeHeight.classList.add("pokemon-height");
    pokeHeight.textContent = `Height: ${pokemonHeight}`;
    resultDiv.appendChild(pokeHeight);
    console.log("Skapat p pokemon-height");

    const pokeWeight = document.createElement("p");
    pokeWeight.classList.add("pokemon-weight");
    pokeWeight.textContent = `Weight: ${pokemonWeight}`;
    resultDiv.appendChild(pokeWeight);
    console.log("Skapat p pokemon-weight");

    // 1. plocka ut name, id, types, height, weight, sprites.front_default
    // 2. bygg upp ett element (t.ex. ett div-kort)
    // 3. skapa <img>, <h2>, <p> osv och appendChild till resultDiv
  } catch (error) {
    resultDiv.innerHTML = "<p>Error: " + error.message + "</p>";
  }
});
