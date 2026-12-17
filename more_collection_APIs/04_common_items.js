const intersection = (firstItems, secondItems) =>
  firstItems.reduce(
    (common, item) =>
      secondItems.includes(item) && !common.includes(item) ? [...common, item] : common,
    [],
  );

module.exports = {
  intersection,
};
