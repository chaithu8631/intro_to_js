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
console.log(pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]));
