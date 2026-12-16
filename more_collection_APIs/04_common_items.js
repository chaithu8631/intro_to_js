const intersection = (firstItems, secondItems) =>
  firstItems.reduce(
    (common, item) =>
      secondItems.includes(item) && !common.includes(item) ? [...common, item] : common,
    [],
  );

console.log(intersection([3, 1, 3, 2], [2, 3, 4]));
