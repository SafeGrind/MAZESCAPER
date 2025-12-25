import {
  createPlayer,
  PLAYER_ONE,
  PLAYER_TWO,
} from "../../constants/player.js";
import {
  renderCharacterList,
  fetchCharacters,
} from "../../services/character-api.js";

function populateSlot(slotIndex, player) {
  const slot = document.querySelector(`.slot[data-index="${slotIndex}"]`);
  if (!slot) return;

  const name = slot.querySelector(".name");
  const image = slot.querySelector("img");
  const form = slot.querySelector(".form");
  const note = slot.querySelector(".empty-note");
  const stats = slot.querySelector(".stats");
  const resilience = slot.querySelector(".resilience");
  const exhaustion = slot.querySelector(".exhaustion");
  const defense = slot.querySelector(".defense");

  form.style.display = "none";
  note.style.display = "none";
  stats.style.display = "flex";

  resilience.textContent = `Resilience: ${player.stats.resilience}`;
  exhaustion.textContent = `Exhaustion: ${player.stats.exhaustion}`;
  defense.textContent = `Defense: ${player.stats.defense}`;

  name.textContent = player.playerUserName;
  image.src = player.imageSource;
}

// Populate initial players
populateSlot(1, PLAYER_ONE);
populateSlot(2, PLAYER_TWO);

let selectedSlotIndex = null;

document.querySelectorAll(".slot").forEach((slot) => {
  const index = slot.dataset.index;
  const img = slot.querySelector("img");
  const nameInput = slot.querySelector(".input-name");
  const note = slot.querySelector(".empty-note");
  const form = slot.querySelector(".form");
  const stats = slot.querySelector(".stats");
  const confirm = slot.querySelector(".confirm");
  const age = slot.querySelector(".input-age");

  const resilienceInput = slot.querySelector(".input-resilience");
  const exhaustionInput = slot.querySelector(".input-exhaustion");
  const defenseInput = slot.querySelector(".input-defense");

  const resilience = slot.querySelector(".resilience");
  const exhaustion = slot.querySelector(".exhaustion");
  const defense = slot.querySelector(".defense");
  const error = slot.querySelector(".error");

  // Show form when clicking "empty-note"
  note.addEventListener("click", () => {
    note.style.display = "none";
    form.style.display = "flex";
  });

  // Image upload and slot selection
  img.addEventListener("click", () => {
    if (stats.style.display === "flex") {
      const prev = document.querySelector(".slot.selected");
      if (prev) prev.classList.remove("selected");
      slot.classList.add("selected");
      selectedSlotIndex = index;
    }

    if (img.src.endsWith("default.png")) {
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "image/*";
      fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            img.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        }
      };
      fileInput.click();
    }
  });

  // Confirm button
  confirm.addEventListener("click", (event) => {
    event.preventDefault();

    if (
      age.value >= 16 &&
      nameInput.value.trim() !== "" &&
      resilienceInput.value !== "" &&
      exhaustionInput.value !== "" &&
      defenseInput.value !== "" &&
      !img.src.endsWith("default.png")
    ) {
      error.style.display = "none";

      populateSlot(
        index,
        createPlayer(
          nameInput.value,
          parseInt(resilienceInput.value),
          parseInt(exhaustionInput.value),
          parseInt(defenseInput.value),
          img.src
        )
      );
    } else {
      error.style.display = "flex";
    }
  });
});

// Start form submission
const startForm = document.getElementById("start-form");
startForm.addEventListener("submit", (event) => {
  if (!selectedSlotIndex) {
    event.preventDefault();
    return;
  }

  const slot = document.querySelector(
    `.slot[data-index="${selectedSlotIndex}"]`
  );
  const selectedName = slot.querySelector(".name").textContent;
  const selectedImage = slot.querySelector("img").src;
  const selectedResilience = slot.querySelector(".resilience").textContent;
  const selectedExhaustion = slot.querySelector(".exhaustion").textContent;
  const selectedDefense = slot.querySelector(".defense").textContent;

  localStorage.setItem(
    "selectedSlot",
    JSON.stringify({
      selectedName,
      selectedImage,
      selectedResilience,
      selectedExhaustion,
      selectedDefense,
    })
  );
});

// Show API characters
function showApiCharacters(characters) {
  const html = renderCharacterList(characters);
  document.getElementById("characters").innerHTML = html;
}
