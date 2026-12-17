const distinct = (items) =>
  items.reduce((unique, item) => (unique.includes(item) ? unique : [...unique, item]), []);

module.exports = {
  distinct,
};
