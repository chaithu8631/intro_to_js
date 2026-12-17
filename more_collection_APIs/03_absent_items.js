const difference = (items, excludedItems) =>
  items.reduce((absent, item) => (excludedItems.includes(item) ? absent : [...absent, item]), []);

module.exports = {
  difference,
};
