async function loadMaze() {
  const response = await fetch(
    "https://guillaumeroux.fr/maze/?rows=10&cols=10&json"
  );
  const mazeData = await response.json();

  const grid = mazeData.map((row) =>
    row.map((cell) => {
      return cell === 0 ? " " : "X";
    })
  );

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
