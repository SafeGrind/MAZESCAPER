async function loadMaze() {
  const response = await fetch(
    "https://cors-anywhere.herokuapp.com/https://guillaumeroux.fr/maze/?rows=10&cols=10&json"
  );

  const mazeData = await response.json();

  const grid = mazeData.map((row) =>
    row.map((cell) => {
      return cell === 0 ? " " : "X";
    })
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
