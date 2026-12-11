const numbers = [5, 2];

numbers.reverse();

console.log(numbers);
const swap = (...elements) => elements.reverse();

const onePass = (numbers) => {
  const sorted = numbers;
  for (let index = 0; index < sorted.length - 1; index++) {
    if (sorted[index] > sorted[index + 1]) {
      const buffer = sorted[index];
      sorted[index] = sorted[index + 1];
      sorted[index + 1] = buffer;
    }
  }
  return numbers;
};

const onePas = ([...numbers]) => {
  const sorted = [numbers.shift()];
  return numbers.reduce((acc, value) => {
    const lastElement = acc.pop();
    const newOrder = lastElement < value ? [lastElement, value] : [value, lastElement];
    return [...acc, ...newOrder];
  }, sorted);
};

const arr = [5,2,4,1];
console.log(arr);
console.log(onePas(arr));
console.log(arr);
console.log(onePass([5, 2, 4, 1]));
console.log(onePass(onePass([5, 2, 4, 1])));
console.log(onePass(onePass(onePass([5, 2, 4, 1]))));
