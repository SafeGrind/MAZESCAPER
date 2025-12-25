window.steps = 0;
window.timerInterval = null;
let currentJoke = null;
let showSetup = true;
async function loadMaze() {
  const response = await fetch(
    "https://api.apiverve.com/v1/maze?width=15&height=15&difficulty=medium",
    {
      headers: { Authorization: "Bearer 95c0ba2c-58b3-48c8-9b2e-bdb8d2577ef9" }, // used an api with a key as i could not find any other api that would work for this project
    }
  );

  const mazeData = await response.json();
  const rawGrid = mazeData.data.grid;

  const grid = rawGrid.map((row) =>
    row.map((cell) => (cell === 0 ? " " : "X"))
  );
  const start = mazeData.data.start;
  const end = mazeData.data.end;
  grid[start.y][start.x] = "P";
  grid[end.y][end.x] = "E";

  window.mazeGrid = grid;
  window.playerPosition = { x: start.x, y: start.y };
  window.exitPosition = { x: end.x, y: end.y };

  if (window.timerInterval) clearInterval(window.timerInterval);
  startTimer();
  renderMaze();
  updateInfo();
}
async function getNPCLine() {
  const response = await fetch(
    "https://official-joke-api.appspot.com/jokes/random"
  );
  const data = await response.json();
  return { setup: data.setup, punchline: data.punchline };
}
async function updateNPC() {
  const messageDiv = document.querySelector(".message");
  if (!currentJoke) currentJoke = await getNPCLine();
  if (showSetup) {
    messageDiv.textContent = currentJoke.setup;
  } else {
    messageDiv.textContent = currentJoke.punchline;
    currentJoke = await getNPCLine();
  }
  showSetup = !showSetup;
}
function renderMaze() {
  const mazeElement = document.querySelector(".maze");
  mazeElement.innerHTML = "";

  const grid = window.mazeGrid;
  grid.forEach((row) => {
    row.forEach((cell) => {
      const cellDiv = document.createElement("div");
      if (cell === "X") cellDiv.style.background = "black";
      if (cell === "P") cellDiv.style.background = "green";
      if (cell === "E") cellDiv.style.background = "red";
      mazeElement.appendChild(cellDiv);
    });
  });
}
function startTimer() {
  const timerSpan = document.getElementById("timer");
  window.timer = 0;

  window.timerInterval = setInterval(() => {
    window.timer++;
    timerSpan.textContent = formatTime(timer);
  }, 1000);
}
function formatTime(time) {
  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}
function updateInfo() {
  const playerSpan = document.getElementById("player-pos");
  const exitSpan = document.getElementById("exit-pos");
  const stepsSpan = document.getElementById("steps-count");

  const player = window.playerPosition;
  const exit = window.exitPosition;

  playerSpan.textContent = `${player.x},${player.y}`;
  exitSpan.textContent = `${exit.x},${exit.y}`;
  stepsSpan.textContent = window.steps;
}
function movePlayer(newX, newY) {
  const grid = window.mazeGrid;
  if (grid[newY][newX] === "X") return;

  const oldPos = window.playerPosition;
  grid[oldPos.y][oldPos.x] = " ";
  grid[newY][newX] = "P";
  window.playerPosition = { x: newX, y: newY };

  window.steps++;
  renderMaze();
  updateInfo();

  if (newX === window.exitPosition.x && newY === window.exitPosition.y)
    endGame();
}
function endGame() {
  clearInterval(window.timerInterval);
  window.timerInterval = null;
  clearInterval(window.npcInterval);

  document.getElementById("end-game-stats").textContent = `Steps: ${
    window.steps
  } | Time: ${formatTime(window.timer)}`;
  const modal = document.getElementById("end-game-modal");
  modal.classList.remove("hidden");

  document.getElementById("replay-btn").onclick = () => {
    modal.classList.add("hidden");
    window.steps = 0;
    loadMaze();
    window.npcInterval = setInterval(updateNPC, 10000);
  };

  document.getElementById("quit-btn").onclick = () => {
    window.location.href = "../landing-page/landing-page.html";
  };
}
function handleKey(e) {
  if (e.repeat) return;
  let dir = null;
  switch (e.key) {
    case "ArrowUp":
      dir = "up";
      break;
    case "ArrowDown":
      dir = "down";
      break;
    case "ArrowLeft":
      dir = "left";
      break;
    case "ArrowRight":
      dir = "right";
      break;
    default:
      return;
  }
  moveByDir(dir);
  animateButton(dir);
}
function animateButton(dir) {
  const btn = document.getElementById(`btn-${dir}`);

  btn.classList.add("pressed");
  setTimeout(() => btn.classList.remove("pressed"), 100);
}
function moveByDir(dir) {
  const pos = window.playerPosition;
  switch (dir) {
    case "up":
      movePlayer(pos.x, pos.y - 1);
      break;
    case "down":
      movePlayer(pos.x, pos.y + 1);
      break;
    case "left":
      movePlayer(pos.x - 1, pos.y);
      break;
    case "right":
      movePlayer(pos.x + 1, pos.y);
      break;
    default:
      return;
  }
}

document.getElementById("btn-up").addEventListener("click", () => {
  moveByDir("up");
  animateButton("up");
});
document.getElementById("btn-down").addEventListener("click", () => {
  moveByDir("down");
  animateButton("down");
});
document.getElementById("btn-left").addEventListener("click", () => {
  moveByDir("left");
  animateButton("left");
});
document.getElementById("btn-right").addEventListener("click", () => {
  moveByDir("right");
  animateButton("right");
});
window.addEventListener("keydown", handleKey);
loadMaze();
window.npcInterval = setInterval(updateNPC, 10000);
