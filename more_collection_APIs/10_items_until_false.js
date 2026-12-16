const takeWhile = (items, predicate) =>
  predicate(items[0]) ? [items[0], takeWhile(items.slice(1), predicate)].flat(1) : [];
console.log(takeWhile([2, 4, 1, 6], (n) => n % 2 === 0));
