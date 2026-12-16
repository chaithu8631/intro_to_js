const difference = function (items, excludedItems) {
  const absentItems = [];
  for (const item of items) {
    if (!excludedItems.includes(item)) {
      absentItems.push(item);
    }
  }
  return absentItems;
};

module.exports = {
  difference,
};
