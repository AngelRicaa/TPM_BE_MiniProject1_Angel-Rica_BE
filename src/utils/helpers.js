export const formatDate = (dateString) => {
  if (!dateString) return "-";

  return new Date(dateString + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const getWaterStatus = (plant) => {
  const lastWatered = new Date(plant.lastWatered + "T00:00:00");
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const nextWatering = new Date(lastWatered);
  nextWatering.setDate(nextWatering.getDate() + Number(plant.waterEvery));

  const daysRemaining = Math.ceil(
    (nextWatering - today) / (1000 * 60 * 60 * 24),
  );

  if (daysRemaining <= 0) {
    return {
      due: true,
      message: "Time to water!",
    };
  }

  return {
    due: false,
    message: `Water in ${daysRemaining} day(s)`,
  };
};
