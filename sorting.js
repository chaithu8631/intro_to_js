const numbers = [5, 2];

numbers.reverse();

console.log(numbers);
const swap = (...elements) => elements.reverse();

const bubbleSortWith = (numbers,order) => {
  let sorted = numbers;
  for (let i = 0; i < numbers.length; i++) {
    if (onePass(sorted,order) === true) {
      return sorted;
    }
  }
};

const isOutOfOrder = (left, right) => left > right;

function adjustOrder(numbers, index) {
  const buffer = numbers[index];
  numbers[index] = numbers[index + 1];
  numbers[index + 1] = buffer;
  return numbers;
}

const onePass = (numbers,order) => {
  let isSorted = true;
  for (let index = 0; index < numbers.length - 1; index++) {
    if (order(numbers[index], numbers[index + 1])) {
      isSorted = false;
      adjustOrder(numbers, index);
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

console.log(bubbleSortWith([5, 4, 3, 6, 2, 8, 1],isOutOfOrder));
console.log(bubbleSortWith(["banana", "mango", "cat", "Mango"],isOutOfOrder));

