export async function fetchMaze() {
  const response = await fetch(
    "https://api.apiverve.com/v1/maze?width=15&height=15&difficulty=medium",
    {
      headers: { Authorization: "Bearer 95c0ba2c-58b3-48c8-9b2e-bdb8d2577ef9" }, // used an api with a key as i could not find any other api that would work for this project
    }
  );

  const mazeData = await response.json();
  return mazeData.data;
}
