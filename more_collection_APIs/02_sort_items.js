const orderBy = (items, selectValue, direction) =>
  items.toSorted((left, right) =>
    direction === "asc"
      ? selectValue(left) - selectValue(right)
      : selectValue(right) - selectValue(left),
  );

console.log(orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"));

module.exports = {
  orderBy,
};
