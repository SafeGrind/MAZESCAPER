import { MAZE_API_KEY } from "./config.js";

// Generates a random 15x15 maze. The key lives in config.js (not committed).
export async function fetchMaze() {
  const response = await fetch(
    "https://api.apiverve.com/v1/maze?width=15&height=15&difficulty=medium",
    { headers: { Authorization: `Bearer ${MAZE_API_KEY}` } }
  );
  const mazeData = await response.json();
  return mazeData.data;
}
