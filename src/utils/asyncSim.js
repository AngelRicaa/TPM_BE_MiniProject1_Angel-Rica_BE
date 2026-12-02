const delay = (milliseconds) => {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
};

export const simulateLoad = async (data) => {
  await delay(700);

  return [...data];
};

export const simulateSave = async () => {
  await delay(300);

  return true;
};
