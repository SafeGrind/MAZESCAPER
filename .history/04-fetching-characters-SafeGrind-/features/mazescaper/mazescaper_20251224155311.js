async function loadMaze() {
  const response = await fetch(
    "https://api.apiverve.com/v1/maze?width=15&height=15&difficulty=medium",
    {
      headers: { Authorization: "Bearer 95c0ba2c-58b3-48c8-9b2e-bdb8d2577ef9" },
    }
  );

  const mazeData = await response.json();
  const rawGrid = mazeData.data.grid;

  const grid = mazeData.map((row) =>
    row.map((cell) => (cell === 0 ? " " : "X"))
  );
  grid[0][0] = "P";
  grid[grid.length - 1][grid[0].length - 1] = "E";

  window.mazeGrid = grid;
  window.playerPosition = { x: 0, y: 0 };

  const mazeElement = document.querySelector(".maze");
  mazeElement.innerHTML = "";

  const map = mazeData.map;
  map.forEach((row) => {
    const rowDiv = document.createElement("div");
    rowDiv.textContent = row.join("");
    mazeElement.appendChild(rowDiv);
  });
}
loadMaze();
