const chunk = (items, size) =>
  items.length < size
    ? [items.slice(0, size)]
    : [items.slice(0, size), ...chunk(items.slice(size), size)];

console.log(chunk([1, 2, 3, 4, 5], 2));
