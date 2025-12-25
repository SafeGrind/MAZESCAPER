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
  const name = document.getElementById(`name-${slotIndex}`);
  const image = document.getElementById(`img-${slotIndex}`);
  const form = document.getElementById(`form-${slotIndex}`);
  const note = document.getElementById(`note-${slotIndex}`);
  const stats = document.getElementById(`stats-${slotIndex}`);
  const resilience = document.getElementById(`resilience-${slotIndex}`);
  const exhaustion = document.getElementById(`exhaustion-${slotIndex}`);
  const defense = document.getElementById(`defense-${slotIndex}`);

  form.style.display = "none";
  note.style.display = "none";
  stats.style.display = "flex";

  resilience.textContent += player.stats.resilience;
  exhaustion.textContent += player.stats.exhaustion;
  defense.textContent += player.stats.defense;

  name.textContent = player.playerUserName;
  image.src = player.imageSource;
}
populateSlot(1, PLAYER_ONE);
populateSlot(2, PLAYER_TWO);

let selectedSlotIndex;
const slots = document.querySelectorAll("[class^='slot-");
slots.forEach((slotEl) => {
  const match = slotEl.className.match(/slot-(\d+)/);
  if (!match) return;
  const i = match[1];

  const note = document.getElementById(`note-${i}`);
  const form = document.getElementById(`form-${i}`);
  const stats = document.getElementById(`stats-${i}`);
  const resilience = document.getElementById(`input-resilience-${i}`);
  const exhaustion = document.getElementById(`input-exhaustion-${i}`);
  const defense = document.getElementById(`input-defense-${i}`);
  const name = document.getElementById(`input-name-${i}`);
  const image = document.getElementById(`img-${i}`);
  const avatar = document.getElementById(`avatar-${i}`);
  const confirm = document.querySelector(`[data-confirm="${i}"]`);
  const age = document.getElementById(`input-age-${i}`);
  const slot = document.querySelector(`.slot-${i}`);
  const error = document.querySelector(`#error-${i}`);

  note.addEventListener("click", () => {
    if (note.style.display != "none") {
      note.style.display = "none";
      form.style.display = "flex";
    }
  });
  avatar.addEventListener("click", () => {
    if (stats.style.display === "flex") {
      const selectedSlot = document.querySelector(".slot.selected");
      if (selectedSlot) selectedSlot.classList.remove("selected");
      slot.classList.add("selected");
      selectedSlotIndex = i;
    }

    if (image.src.endsWith("default.png")) {
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "image/*";
      fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            image.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        }
      };
      fileInput.click();
    }
  });

  confirm.addEventListener("click", (event) => {
    event.preventDefault();
    if (
      age.value >= 16 &&
      name.value.trim() != "" &&
      resilience.value != "" &&
      exhaustion.value != "" &&
      defense.value != "" &&
      !image.src.endsWith("default.png")
    ) {
      error.style.display = "none";
      populateSlot(
        i,
        createPlayer(
          name.value,
          resilience.value,
          exhaustion.value,
          defense.value,
          image.src
        )
      );
    } else {
      error.style.display = "flex";
    }
  });
});

const startForm = document.getElementById("start-form");
startForm.addEventListener("submit", (event) => {
  const selectedSlot = document.querySelector(".slot.selected");
  if (!selectedSlot) {
    event.preventDefault();
  } else {
    const selectedName = document.getElementById(
      `name-${selectedSlotIndex}`
    ).textContent;
    const selectedImage = document.getElementById(
      `img-${selectedSlotIndex}`
    ).src;
    const selectedResilience = document.getElementById(
      `resilience-${selectedSlotIndex}`
    ).textContent;
    const selectedExhaustion = document.getElementById(
      `exhaustion-${selectedSlotIndex}`
    ).textContent;
    const selectedDefense = document.getElementById(
      `defense-${selectedSlotIndex}`
    ).textContent;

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
  }
});

function showApiCharacters(characters) {
  const html = renderCharacterList(characters);
  $("#characters").html(html);
}
