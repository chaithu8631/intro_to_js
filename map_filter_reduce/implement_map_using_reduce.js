const reduce = function (array, reducer, initVal) {
  let init = initVal;

  for (const element of array) {
    init = reducer(init, element);
  }

  return init;
};

const map = function (array, mapper) {
  return reduce(
    array,
    function (a, e) {
      return [...a, mapper(e)];
    },
    [],
  );
};

const doubleNumber = function (x) {
  return x * 2;
};

console.log(map([1, 2, 3], doubleNumber));
