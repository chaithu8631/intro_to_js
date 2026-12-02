const doubleNumber = function (number) {
  return number * 2;
};

const uppercase = function (string) {
  return string.toUpperCase();
};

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

console.log(map([1, 2, 3], doubleNumber));
console.log(map(["hello","apple","mango"], uppercase));
