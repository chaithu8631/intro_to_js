const partitionBy = (items, selectKey) => {
  const groups = [[]];
  for (const item of items) {
    if (selectKey(item) === selectKey(groups.at(-1)[0])) {
      groups.at(-1).push(item);
    } else {
      groups.push([item]);
    }
  }
  return groups.slice(1);
};

module.exports = {
  partitionBy,
};
