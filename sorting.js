const numbers = [5, 2];

numbers.reverse();

console.log(numbers);
const swap = (...elements) => elements.reverse();

const bubbleSortNUmbers = (numbers) => {
  let sorted = numbers;
  for(let i = 0; i<numbers.length-1;i++){
    sorted = onePass(sorted);
  }
  return sorted;
};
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

const onePas = (numbers) => {
  const sorted = [numbers.shift()];
  return numbers.reduce((acc, value) => {
    const lastElement = acc.pop();
    const newOrder = lastElement < value ? [lastElement, value] : [value, lastElement];
    return [...acc, ...newOrder];
  }, sorted);
};

console.log(bubbleSortNUmbers([5,4,3,6,2,8,1]));

