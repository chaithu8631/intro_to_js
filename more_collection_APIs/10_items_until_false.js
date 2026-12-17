const takeWhile = (items, predicate) =>
  predicate(items[0]) ? [items[0], takeWhile(items.slice(1), predicate)].flat(1) : [];

module.exports = {
  takeWhile,
};
