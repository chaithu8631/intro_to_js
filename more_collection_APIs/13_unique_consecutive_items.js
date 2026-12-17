const dedupe = (items) =>
  items.reduce((unique, item) => (unique.at(-1) === item ? [...unique] : [...unique, item]), []);

module.exports = {
  dedupe,
};
