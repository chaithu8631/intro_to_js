const makeRangeValidator = function (lb, ub) {
  return function (number) {
    return lb <= number && number <= ub;
  };
};

const isBetween10to100 = makeRangeValidator(10, 100);
const isBetween100to1000 = makeRangeValidator(100, 1000);

console.log(isBetween10to100(55));
console.log(isBetween100to1000(55));
