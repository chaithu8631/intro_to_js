const numbers = [5, 2];

numbers.reverse();

console.log(numbers);
const swap = (...elements) => elements.reverse();

const bubbleSortNUmbers = (numbers) => {
  let sorted = numbers;
  for (let i = 0; i < numbers.length; i++) {
    if (onePass(sorted) === true) {
      return sorted;
    }
  }
};

const onePass = (numbers) => {
  let isSorted = true;
  for (let index = 0; index < numbers.length - 1; index++) {
    if (numbers[index] > numbers[index + 1]) {
      isSorted = false;
      const buffer = numbers[index];
      numbers[index] = numbers[index + 1];
      numbers[index + 1] = buffer;
    }
  }
  return isSorted;
};

const onePas = (numbers) => {
  const sorted = [numbers.shift()];
  return numbers.reduce((acc, value) => {
    const lastElement = acc.pop();
    const newOrder = lastElement < value ? [lastElement, value] : [value, lastElement];
    return [...acc, ...newOrder];
  }, sorted);
};

console.log(bubbleSortNUmbers([5, 4, 3, 6, 2, 8, 1]));
console.log(bubbleSortNUmbers(["banana","mango","cat","Mango"]));
