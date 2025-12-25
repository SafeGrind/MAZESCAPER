async function loadMaze() {
  const response = await fetch(
    "https://api.noopschallenge.com/mazebot/random?minSize=10&maxSize=10"
  );
  const mazeData = await response.json();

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
