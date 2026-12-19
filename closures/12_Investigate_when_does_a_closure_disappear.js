const makeCounter = function () {
  let count = 0;

  return function () {
    return count++;
  };
};

let counter = makeCounter();

let ref = counter;
counter();
counter();
counter();

console.log(ref());
console.log(counter());
counter = null;
console.log(ref());
