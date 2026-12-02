export const plants = [];

let nextId = 1;

export const addPlant = (plantData) => {
  const newPlant = {
    ...plantData,
    id: nextId++,
    lastWatered: new Date().toISOString().slice(0, 10),
  };

  plants.push(newPlant);
  return newPlant;
};

export const getPlantById = (id) => {
  return plants.find((plant) => plant.id === id);
};

export const updatePlant = (id, updatedData) => {
  const index = plants.findIndex((plant) => plant.id === id);

  if (index === -1) {
    return false;
  }

  plants[index] = {
    ...plants[index],
    ...updatedData,
  };

  return true;
};

export const deletePlant = (id) => {
  const remainingPlants = plants.filter((plant) => plant.id !== id);

  if (remainingPlants.length === plants.length) {
    return false;
  }

  plants.splice(0, plants.length, ...remainingPlants);
  return true;
};
