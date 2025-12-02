export const PLAYER_ONE = createPlayer(
  "Goblin",
  200,
  5,
  15,
  10,
  "../../public/goblin.png"
);
export const PLAYER_TWO = createPlayer(
  "Skeleton",
  200,
  20,
  1,
  10,
  "../../public/skeleton.png"
);
export function createPlayer(
  playerUserName,
  totalScore,
  resilience,
  exhaustion,
  defense,
  imageSource
) {
  return {
    playerUserName: playerUserName,
    totalScore: totalScore,
    maxHealth: 100,
    currentHealth: 100,
    stats: {
      resilience: resilience,
      exhaustion: exhaustion,
      defense: defense,
    },
    imageSource: imageSource,
    inventory: [],

    updateScore(points) {
      this.totalScore += points;
      return this.totalScore;
    },

    loseHealth(damageAmount) {
      let damage =
        (damageAmount * this.stats.exhaustion - this.stats.defense) /
        this.stats.resilience;
      this.currentHealth = Math.max(0, this.currentHealth - damage);
      return this.currentHealth;
    },

    gainHealth(healAmount) {
      let heal = (healAmount / this.stats.exhaustion) * this.stats.resilience;
      this.currentHealth = Math.min(this.maxHealth, this.currentHealth + heal);
      return this.currentHealth;
    },
  };
}
