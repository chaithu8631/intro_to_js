const dedupe = (items) =>
  items.reduce((unique, item) => (unique.at(-1) === item ? [...unique] : [...unique, item]), []);
console.log(dedupe([1, 1, 2, 2, 1, 1]));
