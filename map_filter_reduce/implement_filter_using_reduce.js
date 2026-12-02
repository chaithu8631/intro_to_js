const isOdd = function (number) {
  return number % 2 === 1;
};

const isLonger = function (string) {
  return string.length > 5;
};

const reduce = function (array, reducer, initVal) {
  let init = initVal;

  for (const element of array) {
    init = reducer(init, element);
  }

  return init;
};

const filter = function (array, predicate) {
  return reduce(
    array,
    function (a, e) {
      return [...a, predicate(e)];
    },
    [],
  );
};

console.log(filter([1, 2, 3], isOdd));
console.log(filter([], isOdd));
console.log(filter(["hello", "apple", "mango", "papaya", "sapota"], isLonger));
console.log(filter(["hello", "apple", "mango"], isLonger));
