export function sortByStrength(characters) {
  return characters.sort((character1, character2) => {
    const strength1 =
      character1.resilience + character1.exhaustion + character1.defense;
    const strength2 =
      character2.resilience + character2.exhaustion + character2.defense;
    return strength2 - strength1;
  });
}
