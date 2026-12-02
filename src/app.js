import {
  plants,
  addPlant,
  getPlantById,
  updatePlant,
  deletePlant,
} from "./data/state.js";

import { simulateLoad, simulateSave } from "./utils/asyncSim.js";

import { renderStats, renderPlants } from "./ui/render.js";

const plantForm = document.querySelector("#plantForm");
const plantList = document.querySelector("#plantList");
const searchInput = document.querySelector("#searchInput");
const formTitle = document.querySelector("#formTitle");
const submitButton = document.querySelector("#submitButton");
const cancelEditButton = document.querySelector("#cancelEdit");
const formMessage = document.querySelector("#formMessage");

let editingId = null;

const getToday = () => {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

document.querySelector("#plantDate").value = getToday();

const renderAll = () => {
  const keyword = searchInput.value.toLowerCase();

  const filteredPlants = plants.filter((plant) => {
    return (
      plant.name.toLowerCase().includes(keyword) ||
      plant.species.toLowerCase().includes(keyword)
    );
  });

  renderStats(plants);
  renderPlants(
    filteredPlants,
    plantList,
    handleEdit,
    handleDelete,
    handleWater,
  );
};

const resetForm = () => {
  plantForm.reset();
  editingId = null;

  formTitle.textContent = "Add a New Plant";
  submitButton.textContent = "+ Add Plant";
  cancelEditButton.classList.add("hidden");
  formMessage.textContent = "";

  document.querySelector("#plantDate").value = getToday();
};

plantForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!plantForm.checkValidity()) {
    plantForm.reportValidity();
    return;
  }

  const formData = {
    name: document.querySelector("#plantName").value.trim(),
    species: document.querySelector("#plantSpecies").value.trim(),
    dateAcquired: document.querySelector("#plantDate").value,
    waterEvery: Number(document.querySelector("#waterEvery").value),
    light: document.querySelector("#plantLight").value,
    notes: document.querySelector("#plantNotes").value.trim(),
  };

  const { name, species, dateAcquired, waterEvery, light, notes } = formData;

  if (!name || !species || waterEvery < 1) {
    formMessage.textContent = "Please complete the form correctly.";
    return;
  }

  try {
    if (editingId !== null) {
      updatePlant(editingId, {
        name,
        species,
        dateAcquired,
        waterEvery,
        light,
        notes,
      });
    } else {
      addPlant({
        name,
        species,
        dateAcquired,
        waterEvery,
        light,
        notes,
      });
    }

    await simulateSave();

    resetForm();
    renderAll();
  } catch (error) {
    formMessage.textContent = "Failed to save plant.";
    console.error(error);
  }
});

function handleEdit(id) {
  const plant = getPlantById(id);

  if (!plant) return;

  editingId = id;

  document.querySelector("#plantName").value = plant.name;
  document.querySelector("#plantSpecies").value = plant.species;
  document.querySelector("#plantDate").value = plant.dateAcquired;
  document.querySelector("#waterEvery").value = plant.waterEvery;
  document.querySelector("#plantLight").value = plant.light;
  document.querySelector("#plantNotes").value = plant.notes;

  formTitle.textContent = "Edit Plant";
  submitButton.textContent = "Save Changes";
  cancelEditButton.classList.remove("hidden");

  document.querySelector("#add-plant").scrollIntoView({
    behavior: "smooth",
  });
}

async function handleDelete(id) {
  const confirmed = confirm("Are you sure you want to delete this plant?");

  if (!confirmed) return;

  try {
    deletePlant(id);
    await simulateSave();
    renderAll();
  } catch (error) {
    console.error("Failed to delete plant:", error);
  }
}

async function handleWater(id) {
  try {
    updatePlant(id, {
      lastWatered: getToday(),
    });

    await simulateSave();
    renderAll();
  } catch (error) {
    console.error("Failed to update watering status:", error);
  }
}

cancelEditButton.addEventListener("click", resetForm);

searchInput.addEventListener("input", renderAll);

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-link.active")?.classList.remove("active");
    link.classList.add("active");
  });
});

const initializeApp = async () => {
  plantList.textContent = "Loading your plants...";

  try {
    const loadedPlants = await simulateLoad(plants);

    plants.splice(0, plants.length, ...loadedPlants);

    renderAll();
  } catch (error) {
    plantList.textContent = "Failed to load plants.";
    console.error(error);
  }
};

initializeApp();
