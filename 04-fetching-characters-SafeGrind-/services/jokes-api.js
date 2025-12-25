export async function fetchRandomJoke() {
  const response = await fetch(
    "https://official-joke-api.appspot.com/jokes/random"
  );
  const data = await response.json();
  return { setup: data.setup, punchline: data.punchline };
}
