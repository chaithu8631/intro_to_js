const partitionBy = (items, selectKey) =>
  items.reduce((groups, item) => {
    if (groups.length === 0 || selectKey(groups.at(-1).at(-1)) !== selectKey(item)) {
      groups.push([item]);
    } else {
      groups.at(-1).push(item);
    }
    return groups;
  }, []);
console.log(partitionBy([1, 3, 2, 4, 5], (n) => n % 2));

module.exports = {
  partitionBy,
};
