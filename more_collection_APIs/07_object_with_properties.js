const pick = (object, keys) => {
  return keys
    .filter((key) => {
      return Object.keys(object).includes(key);
    })
    .reduce((newObject, property) => {
      newObject[property] = object[property];
      return newObject;
    }, {});
};

module.exports = {
  pick,
};
