const orderBy = (items, selectValue, direction) =>
  items.toSorted((left, right) =>
    direction === "asc"
      ? selectValue(left) - selectValue(right)
      : selectValue(right) - selectValue(left),
  );

module.exports = {
  orderBy,
};
