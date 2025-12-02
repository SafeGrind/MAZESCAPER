const player = JSON.parse(localStorage.getItem("selectedSlot"));

// code insipred by the paperclip game
document.querySelector(".player-name").textContent = player.selectedName;
document.querySelector(".avatar-wrap img").src = player.selectedImage;
document.querySelector("#resilience").textContent = player.selectedResilience;
document.querySelector("#exhaustion").textContent = player.selectedExhaustion;
document.querySelector("#defense").textContent = player.selectedDefense;

const totalSwordsDisplay = document.querySelector("#sword-count");
const craftSword = document.querySelector("#make-sword-btn");
const swordPriceDisplay = document.querySelector("#price-per-sword .metric");
const lowerPriceBtn = document.querySelector("#lower-price");
const raisePriceBtn = document.querySelector("#raise-price");
const remainingIronDisplay = document.querySelector("#remaining-iron .metric");
const demandDisplay = document.querySelector("#demand .metric");
const fundsDisplay = document.querySelector("#available-funds .metric");
const buyIronBtn = document.querySelector("#remaining-iron .small-btn");
const factoriesDisplay = document.querySelector("#factories .metric");
const buyFactoryBtn = document.querySelector("#factories #buy");
const upgradeFactoryBtn = document.querySelector("#factories #upgrade");
const swordRateDisplay = document.querySelector("#swords-per-second .metric");
const speech = document.querySelector(".speech");
const unsoldInventoryDisplay = document.querySelector(
  "#unsold-inventory .metric"
);

const ironPerBuy = 1000;
let prevTotalSwords = 0;
let swordRate = 0;
let funds = 0;
let swordPrice = 0.25;
let totalSwords = 0;
let unsoldInventory = 0;
let remainingIron = 1000;
let ironPrice = 25;
let factoryPrice = 10;
let demand;
let soldSwords;
let transaction;
let factories = 0;
let factoryUpgrade = 1;
let factoryUpgradePrice = 50;
upgradeFactoryBtn.addEventListener("click", () => {
  upgradeFactory();
});
buyIronBtn.addEventListener("click", () => {
  buyIron();
});
buyFactoryBtn.addEventListener("click", () => {
  buyFactory();
});

craftSword.addEventListener("click", () => {
  if (remainingIron > 0) {
    totalSwords++;
    unsoldInventory++;
    remainingIron--;
  }
});

lowerPriceBtn.addEventListener("click", () => {
  lowerPrice();
  updateDemand();
});

raisePriceBtn.addEventListener("click", () => {
  raisePrice();
  updateDemand();
});
function upgradeFactory() {
  if (funds >= factoryUpgradePrice) {
    funds -= factoryUpgradePrice;
    factoryUpgrade += 1;
    factoryUpgradePrice += 25;
  }
}
function findSwordRate() {
  if (totalSwords > prevTotalSwords) {
    swordRate = totalSwords - prevTotalSwords;
    prevTotalSwords = totalSwords;
  } else swordRate = 0;
}
function factoryProduction() {
  totalSwords += factories * factoryUpgrade;
  unsoldInventory += factories * factoryUpgrade;
}
function buyFactory() {
  if (funds >= factoryPrice) {
    funds -= factoryPrice;
    factories++;
    factoryPrice += 5;
  }
}
function buyIron() {
  if (funds >= ironPrice) {
    funds -= ironPrice;
    ironPrice += 1;
    remainingIron += ironPerBuy;
  }
}
function updateDemand() {
  demand = Math.floor(8 / swordPrice);
}
function lowerPrice() {
  if (swordPrice > 0.01)
    swordPrice = Math.round((swordPrice - 0.01) * 100) / 100;
}

function raisePrice() {
  swordPrice = Math.round((swordPrice + 0.01) * 100) / 100;
}

function sellSwords(swordsDemanded) {
  if (unsoldInventory > 0) {
    if (swordsDemanded > unsoldInventory) {
      transaction = Math.floor(unsoldInventory * swordPrice * 1000) / 1000;
      funds += transaction;
      soldSwords = unsoldInventory;
      unsoldInventory = 0;
    } else {
      transaction = Math.floor(swordsDemanded * swordPrice * 1000) / 1000;
      funds = Math.floor((funds + transaction) * 100) / 100;
      unsoldInventory -= swordsDemanded;
    }
  }
}
function updateDisplay() {
  swordPriceDisplay.textContent = `$${swordPrice.toFixed(2)}`;
  demandDisplay.textContent = `${demand}%`;
  totalSwordsDisplay.textContent = totalSwords;
  unsoldInventoryDisplay.textContent = unsoldInventory;
  remainingIronDisplay.textContent = remainingIron;
  fundsDisplay.textContent = `$${funds.toFixed(2)}`;
  buyIronBtn.textContent = `Buy iron: $${ironPrice}`;
  factoriesDisplay.textContent = factories;
  buyFactoryBtn.textContent = `Buy factory: $${factoryPrice}`;
  swordRateDisplay.textContent = swordRate;
  upgradeFactoryBtn.textContent = `Upgrade factory: $${factoryUpgradePrice}`;
}
// game loop
window.setInterval(function () {
  updateDemand();
  updateDisplay();
  if (totalSwords === 0)
    speech.textContent =
      "Hello there, to get started click on forge a sword!\nDon't forget that you can always modify the price of your unsold swords.";
  if (totalSwords === 1)
    speech.textContent =
      "Was fearly easy huh? Now continue making more swords and save up 10$ to buy your first factory!";
  if (factories === 1)
    speech.textContent =
      "Good job!\nNow you have some automation, keep in mind that you need to buy more iron once you run out. And this is just a demo, not much else to do.";
  if (totalSwords >= 500 && totalSwords < 1000)
    speech.textContent = "wow half a tousand swords, you have some dedication.";
  if (totalSwords >= 1000)
    speech.textContent =
      "Why are you still here???\n Go play some other game or something.";
}, 100);

// slow loop
window.setInterval(function () {
  if (Math.random() < demand / 100)
    sellSwords(Math.floor(0.05 * Math.pow(demand, 1.15)));
  factoryProduction();
  findSwordRate();
}, 1000);
