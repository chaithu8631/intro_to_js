const difference = (items, excludedItems) =>
  items.reduce((absent, item) => (excludedItems.includes(item) ? absent : [...absent, item]), []);

console.log(difference([3, 1, 2, 1], [2, 3]));

module.exports = {
  difference,
};
