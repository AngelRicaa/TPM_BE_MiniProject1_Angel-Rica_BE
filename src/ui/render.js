import { formatDate, getWaterStatus } from "../utils/helpers.js";

export const renderStats = (plants) => {
  const totalPlants = plants.length;

  const needWater = plants.filter((plant) => getWaterStatus(plant).due).length;

  const collectionCount = new Set(
    plants.map((plant) => plant.species.toLowerCase()),
  ).size;

  document.querySelector("#totalPlants").textContent = totalPlants;
  document.querySelector("#needWater").textContent = needWater;
  document.querySelector("#collectionCount").textContent = collectionCount;
};

export const renderPlants = (plants, container, onEdit, onDelete, onWater) => {
  container.replaceChildren();

  if (plants.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";

    const icon = document.createElement("span");
    icon.textContent = "🪴";

    const message = document.createElement("p");
    message.textContent = "No plants found. Add your first plant!";

    emptyState.append(icon, message);
    container.appendChild(emptyState);
    return;
  }

  const plantCards = plants.map((plant) => {
    const card = document.createElement("article");
    card.className = "plant-card";

    const status = getWaterStatus(plant);

    const emoji = document.createElement("div");
    emoji.className = "plant-emoji";
    emoji.textContent = "🪴";

    const name = document.createElement("h3");
    name.textContent = plant.name;

    const species = document.createElement("p");
    species.className = "plant-species";
    species.textContent = plant.species;

    const info = document.createElement("p");
    info.className = "plant-info";
    info.textContent = `☀️ ${plant.light} | 💧 Every ${plant.waterEvery} day(s)`;

    const acquired = document.createElement("p");
    acquired.className = "plant-info";
    acquired.textContent = `Added: ${formatDate(plant.dateAcquired)}`;

    const notes = document.createElement("p");
    notes.className = "plant-info";
    notes.textContent = plant.notes || "No notes yet.";

    const statusBadge = document.createElement("span");
    statusBadge.className = status.due ? "plant-status due" : "plant-status";
    statusBadge.textContent = status.message;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const waterButton = document.createElement("button");
    waterButton.className = "btn-water";
    waterButton.textContent = "💧 Watered";
    waterButton.addEventListener("click", () => onWater(plant.id));

    const editButton = document.createElement("button");
    editButton.className = "btn-edit";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => onEdit(plant.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn-delete";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => onDelete(plant.id));

    actions.append(waterButton, editButton, deleteButton);

    card.append(
      emoji,
      name,
      species,
      info,
      acquired,
      notes,
      statusBadge,
      actions,
    );

    return card;
  });

  plantCards.forEach((card) => {
    container.appendChild(card);
  });
};
