const createCounter = function (min, max) {
  let currentCount = min;
  return {
    dec: function () {
      if (min < currentCount) {
        return currentCount--;
      }
      return currentCount;
    },
    inc: function () {
      if (currentCount < max) {
        return currentCount++;
      }

      return currentCount;
    },
  };
};
const counterOf1to10 = createCounter(1, 10);

console.log(counterOf1to10.dec());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.inc());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
console.log(counterOf1to10.dec());
