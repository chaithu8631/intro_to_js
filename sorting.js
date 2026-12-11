const isNumberOutOfOrder = (left, right) => left > right;

function adjustOrder(array, index) {
  const buffer = array[index];
  array[index] = array[index + 1];
  array[index + 1] = buffer;
  return array;
}

const onePass = (array, order) => {
  let isSorted = true;
  for (let index = 0; index < array.length - 1; index++) {
    if (order(array[index], array[index + 1])) {
      isSorted = false;
      adjustOrder(array, index);
    }
  }
  return isSorted;
};

const bubbleSortWith = (array, order) => {
  let sorted = array;
  for (let i = 0; i < array.length; i++) {
    if (onePass(sorted, order)) {
      return sorted;
    }
  }
};

console.log(bubbleSortWith([5, 2, 4, 1, 3], isNumberOutOfOrder));
console.log(bubbleSortWith(["pear", "apple", "fig"], (left, right) => left > right));
console.log(
  bubbleSortWith(["pear", "apple", "fig", "banana"], (left, right) => left.length > right.length),
);
console.log(bubbleSortWith([5, 2, 4, 1, 3], (left, right) => left < right));
