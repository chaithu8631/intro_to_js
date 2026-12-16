const asc = (selectValue, left, right) => selectValue(left) - selectValue(right);
const desc = (selectValue, left, right) => selectValue(right) - selectValue(left);

const orderBy = function (items, selectValue, direction) {
  const orders = { asc, desc };
  return items.toSorted((left, right) => orders[direction](selectValue, left, right));
};

module.exports = {
  orderBy,
};
