const distinct = (items) =>
  items.reduce((unique, item) => (unique.includes(item) ? unique : [...unique, item]), []);
console.log(distinct([3, 1, 3, 2, 1]));
