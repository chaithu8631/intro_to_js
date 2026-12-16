const dropWhile = (items, predicate) =>
  predicate(items[0]) ? dropWhile(items.slice(1), predicate) : items;
console.log(dropWhile([2, 4, 1, 6], (n) => n % 2 === 0));
