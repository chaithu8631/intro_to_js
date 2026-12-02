const reduce = function (array, reducer, initVal) {
  let init = initVal;

  for (const element of array) {
    init = reducer(init, element);
  }

  return init;
};
const result = reduce(
  [1, 2, 3, 4],
  function (accumulator, element) {
    console.log(accumulator, element);
    return accumulator + element * element;
  },
  0,
);
console.log(result);
