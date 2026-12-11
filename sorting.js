const isNumberOutOfOrder = (left, right) => left > right;
const byNumber = (left, right) => left - right;
const byLength = (left, right) => left.length - right.length;

const byText = (left, right) => {
  if (left < right) {
    return -1;
  }

  if (left > right) {
    return 1;
  }

  return 0;
};

function adjustOrder(array, index) {
  const buffer = array[index];
  array[index] = array[index + 1];
  array[index + 1] = buffer;
  return array;
}

const onePass = (array, comparator) => {
  let isSorted = true;
  for (let index = 0; index < array.length - 1; index++) {
    if (comparator(array[index], array[index + 1]) > 0) {
      isSorted = false;
      adjustOrder(array, index);
    }
  }
  return isSorted;
};

const bubbleSort = (array, comparator) => {
  let sorted = array;
  return onePass(sorted, comparator) ? sorted : bubbleSort(sorted, comparator);
};
const people = [
  { name: "Asha", age: 31 },
  { name: "Ravi", age: 24 },
  { name: "Meera", age: 28 },
];

console.log(bubbleSort([5, 2, 4, 1, 3], byNumber));
console.log(bubbleSort([5, 2, 4, 1, 3], (left, right) => right - left));
console.log(bubbleSort(["pear", "apple", "fig", "banana"], byText));
console.log(bubbleSort(["pear", "apple", "fig", "banana"], byLength));
console.log(bubbleSort(people, (left, right) => left.age - right.age));
