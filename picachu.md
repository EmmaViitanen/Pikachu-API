# Övningsuppgift – PokéAPI (Hämta och visa Pokémon)

Hej!

Här kommer en praktisk övning i API-hantering med JavaScript Fetch API. Uppgiften går ut på att bygga en enkel webbsida där användaren kan söka efter en Pokémon och få se information om den.

---

## Uppgiftsbeskrivning

Du ska skapa en webbsida där användaren:

- Skriver in namnet på en Pokémon (t.ex. `pikachu`, `bulbasaur`, `charizard`) i ett input/textfält.
- Klickar på en knapp för att hämta data från PokéAPI.
- Får se bild och nyckelfakta om den valda Pokémonen.
- Du väljer layout och design men det skall vara enkelt och fokusera på funktionen.

---

## API-information

Du använder det kostnadsfria PokéAPI:

- **Bas-URL:** `https://pokeapi.co/api/v2/pokemon/{name}`
- **Exempel:** `https://pokeapi.co/api/v2/pokemon/pikachu`

Viktiga fält i JSON-svaret:

- `name` – namnet på Pokémon.
- `id` – Pokédex-nummer.
- `types` – array med typer (t.ex. electric, fire).
- `height` – längd.
- `weight` – vikt.
- `sprites.front_default` – URL till bild (sprite).

---

## Krav

### HTML

Sidan ska innehålla:

- Ett inputfält (`<input>`) för Pokémon-namn.
- En knapp (`<button>`) för att starta sökningen.
- En container (`<div>`) där resultatet ska visas.

### JavaScript

Du ska:

- Använda `async/await med try catch` för att hämta data från API:t.
- Extrahera och visa:
  - Namn
  - ID
  - Typ(er)
  - Vikt och längd
  - Bild (sprite)
- Presentera resultatet i DOM (via `innerHTML` eller med andra DOM-metoder).
