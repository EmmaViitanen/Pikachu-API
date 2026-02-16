const express = require("express");
const app = express();
const PORT = 3000;

app.use("/", express.static("public"));

app.get("/api/pokemon/:name", (req, res) => {
  const pokemon = `https://pokeapi.co/api/v2/pokemon/${req.params.name}`;

  fetch(pokemon)
    .then((response) => response.json())
    .then((data) => res.json(data))
    .catch((error) => res.status(500).json({ error: "Kunde inte hämta data" }));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
