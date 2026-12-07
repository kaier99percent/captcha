const PHOTO_URL =
  "url('https://upload.wikimedia.org/wikipedia/commons/b/b8/Darwin_%28AU%29%2C_Knuckey_St-Mitchell_St%2C_Traffic_Light_--_2019_--_4328.jpg')";
const TARGET_TILES = new Set([0, 1, 2, 4, 5]);

const grid = document.querySelector("#image-grid");
const status = document.querySelector("#status");
const verifyButton = document.querySelector("#verify-button");
const refreshButton = document.querySelector("#refresh-button");
const selectedTiles = new Set();

grid.style.setProperty("--street-photo", PHOTO_URL);

for (let index = 0; index < 9; index += 1) {
  const row = Math.floor(index / 3);
  const column = index % 3;
  const tile = document.createElement("button");

  tile.className = "tile";
  tile.type = "button";
  tile.setAttribute("aria-label", `Tile ${index + 1}, row ${row + 1}, column ${column + 1}`);
  tile.setAttribute("aria-pressed", "false");
  tile.style.backgroundPosition = `${column * 50}% ${row * 50}%`;
  tile.addEventListener("click", () => {
    if (selectedTiles.has(index)) {
      selectedTiles.delete(index);
      tile.setAttribute("aria-pressed", "false");
    } else {
      selectedTiles.add(index);
      tile.setAttribute("aria-pressed", "true");
    }

    status.textContent = "";
    status.classList.remove("success");
  });

  grid.append(tile);
}

verifyButton.addEventListener("click", () => {
  if (selectedTiles.size === 0) {
    status.textContent = "Select at least one tile to continue.";
    status.classList.remove("success");
    return;
  }

  const isCorrect =
    selectedTiles.size === TARGET_TILES.size &&
    [...TARGET_TILES].every((index) => selectedTiles.has(index));

  if (isCorrect) {
    status.textContent = "Verification complete. Thanks!";
    status.classList.add("success");
    verifyButton.disabled = true;
    grid.querySelectorAll("button").forEach((tile) => {
      tile.disabled = true;
    });
    return;
  }

  status.textContent = "Not quite. Try selecting the traffic-light tiles again.";
  status.classList.remove("success");
});

refreshButton.addEventListener("click", () => {
  selectedTiles.clear();
  grid.querySelectorAll("button").forEach((tile) => {
    tile.disabled = false;
    tile.setAttribute("aria-pressed", "false");
  });
  verifyButton.disabled = false;
  status.textContent = "";
  status.classList.remove("success");
});
