const chunk = (items, size) =>
  items.length < size
    ? [items.slice(0, size)]
    : [items.slice(0, size), ...chunk(items.slice(size), size)];

module.exports = {
  chunk,
};
