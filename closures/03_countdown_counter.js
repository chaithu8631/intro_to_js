const makeCountdown = function (initialValue) {
  let currentCount = initialValue;
  return function () {
    if (currentCount <= 0) {
      return 0;
    }
    return currentCount--;
  };
};

const countdown = makeCountdown(3);

console.log(countdown());
console.log(countdown());
console.log(countdown());
console.log(countdown());
console.log(countdown());
