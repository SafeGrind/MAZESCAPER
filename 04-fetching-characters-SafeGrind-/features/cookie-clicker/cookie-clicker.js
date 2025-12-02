import { PLAYER_ONE, PLAYER_TWO } from "../../constants/player.js";

const BakePoints = 10;
const SmackDamage = 20;
const ConsumeHeal = 20;

const playerCards = document.querySelectorAll(".player-card");
const modal = document.querySelector(".modal");

function displayStats(player, index) {
  const card = playerCards[index];
  const cookiesDiv = card.querySelector(".cookies");
  const greenBar = card.querySelector(".progress-green");
  const redBar = card.querySelector(".progress-red");

  cookiesDiv.textContent = `TOTAL COOKIES ${player.totalScore}`;

  const health = (player.currentHealth / player.maxHealth) * 100;
  greenBar.style.flex = health;
  redBar.style.flex = 100 - health;
}

function bake(player) {
  player.updateScore(BakePoints);
  checkGameOver();
  render();
}
function smack(player) {
  player.loseHealth(SmackDamage);
  checkGameOver();
  render();
}
function consume(player) {
  if (player.totalScore >= ConsumeHeal) {
    player.gainHealth(ConsumeHeal);
    player.updateScore(-ConsumeHeal);
    checkGameOver();
    render();
  }
}
function render() {
  displayStats(PLAYER_ONE, 0);
  displayStats(PLAYER_TWO, 1);
}
render();

function checkGameOver() {
  console.log(PLAYER_ONE.currentHealth);
  if (PLAYER_ONE.currentHealth <= 0 || PLAYER_TWO.currentHealth <= 0)
    gameOver();
  if (
    (PLAYER_ONE.totalScore >= PLAYER_TWO.totalScore * 3 &&
      PLAYER_ONE.totalScore >= 30) ||
    (PLAYER_TWO.totalScore >= PLAYER_ONE.totalScore * 3 &&
      PLAYER_TWO.totalScore >= 30)
  )
    gameOver();
}

function gameOver() {
  modal.style.display="flex";
}

function rematch(){
    PLAYER_ONE.currentHealth = PLAYER_ONE.maxHealth;
    PLAYER_TWO.currentHealth = PLAYER_TWO.maxHealth;
    
    PLAYER_ONE.totalScore = 0;
    PLAYER_TWO.totalScore = 0;
    modal.style.display="none";
    render();
}

//button handlers
playerCards[0]
  .querySelector(".bake")
  .addEventListener("click", () => bake(PLAYER_ONE));
playerCards[0]
  .querySelector(".smack")
  .addEventListener("click", () => smack(PLAYER_TWO));
playerCards[0]
  .querySelector(".consume")
  .addEventListener("click", () => consume(PLAYER_ONE));

playerCards[1]
  .querySelector(".bake")
  .addEventListener("click", () => bake(PLAYER_TWO));
playerCards[1]
  .querySelector(".smack")
  .addEventListener("click", () => smack(PLAYER_ONE));
playerCards[1]
  .querySelector(".consume")
  .addEventListener("click", () => consume(PLAYER_TWO));

  modal.querySelector(".home").addEventListener("click", () => location.href='../index.html');
  modal.querySelector(".rematch").addEventListener("click", () => rematch())