const sum = (current, accumulator) => current + accumulator;

const numbers = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8, 9],
];

const sumOfInnerArray = numbers.map((element) => element.reduce(sum, 0));

console.log(sumOfInnerArray);
