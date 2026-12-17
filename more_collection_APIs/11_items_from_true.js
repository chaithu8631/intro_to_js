const dropWhile = (items, predicate) =>
  predicate(items[0]) ? dropWhile(items.slice(1), predicate) : items;

module.exports = {
  dropWhile,
};
