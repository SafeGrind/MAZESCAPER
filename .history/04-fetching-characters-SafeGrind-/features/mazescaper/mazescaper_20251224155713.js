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
  const start = mazeData.data.start;
  const end = mazeData.data.end;
  grid[start.y][start.x] = "P";
  grid[end.y][end.x] = "E"

  window.mazeGrid = grid;
  window.playerPosition = { x: start.x, y: start.y };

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
