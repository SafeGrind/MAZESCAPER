import { fetchMaze } from "../../services/maze-api.js";
import { fetchRandomJoke } from "../../services/jokes-api.js";

let steps = 0;
let timerInterval = null;
let npcInterval = null;
let mazeGrid;
let playerPosition;
let exitPosition;
let timer = 0;
let currentJoke = null;
let showSetup = true;

addEventListener("keydown", handleKey);
loadMaze();
npcInterval = setInterval(updateNPC, 10000);

async function loadMaze() {
  const data = await fetchMaze();
  const rawGrid = data.grid;

  const grid = rawGrid.map((row) =>
    row.map((cell) => (cell === 0 ? " " : "X"))
  );
  const start = data.start;
  const end = data.end;
  grid[start.y][start.x] = "P";
  grid[end.y][end.x] = "E";

  mazeGrid = grid;
  playerPosition = { x: start.x, y: start.y };
  exitPosition = { x: end.x, y: end.y };

  if (timerInterval) clearInterval(timerInterval);
  startTimer();
  renderMaze();
  updateInfo();
}

async function updateNPC() {
  const messageDiv = document.querySelector(".message");
  if (!currentJoke) currentJoke = await fetchRandomJoke();

  if (showSetup) {
    messageDiv.textContent = currentJoke.setup;
  } else {
    messageDiv.textContent = currentJoke.punchline;
    currentJoke = await fetchRandomJoke();
  }
  showSetup = !showSetup;
}

function renderMaze() {
  const mazeElement = document.querySelector(".maze");
  mazeElement.innerHTML = "";

  const grid = mazeGrid;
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
  timer = 0;

  timerInterval = setInterval(() => {
    timer++;
    timerSpan.textContent = formatTime(timer);
  }, 1000);
}

function updateInfo() {
  const playerSpan = document.getElementById("player-pos");
  const exitSpan = document.getElementById("exit-pos");
  const stepsSpan = document.getElementById("steps-count");

  const player = playerPosition;
  const exit = exitPosition;

  playerSpan.textContent = `${player.x},${player.y}`;
  exitSpan.textContent = `${exit.x},${exit.y}`;
  stepsSpan.textContent = steps;
}

function movePlayer(newX, newY) {
  const grid = mazeGrid;
  if (grid[newY][newX] === "X") return;

  const oldPos = playerPosition;
  grid[oldPos.y][oldPos.x] = " ";
  grid[newY][newX] = "P";
  playerPosition = { x: newX, y: newY };

  steps++;
  renderMaze();
  updateInfo();

  if (newX === exitPosition.x && newY === exitPosition.y) endGame();
}

function moveByDir(dir) {
  const pos = playerPosition;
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

function endGame() {
  clearInterval(timerInterval);
  timerInterval = null;
  clearInterval(npcInterval);

  document.getElementById(
    "end-game-stats"
  ).textContent = `Steps: ${steps} | Time: ${formatTime(timer)}`;
  const modal = document.getElementById("end-game-modal");
  modal.classList.remove("hidden");

  document.getElementById("replay-btn").onclick = () => {
    modal.classList.add("hidden");
    steps = 0;
    clearInterval(npcInterval);
    loadMaze();
    npcInterval = setInterval(updateNPC, 10000);
  };

  document.getElementById("quit-btn").onclick = () => {
    location.href = "../landing-page/landing-page.html";
  };
}

function formatTime(time) {
  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function animateButton(dir) {
  const btn = document.getElementById(`btn-${dir}`);

  btn.classList.add("pressed");
  setTimeout(() => btn.classList.remove("pressed"), 100);
}

function handleKey(e) {
  if (e.repeat) return; // ensures that u cant hold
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
