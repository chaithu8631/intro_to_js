const createSequenceGenerator = function (initialState, transitionFunction) {
  let currentState = initialState;
  return function () {
    const prevState = currentState;
    currentState = transitionFunction(currentState);
    return prevState;
  };
};

const evenNumbers = createSequenceGenerator(0, (n) => n + 2);
const powerOfThree = createSequenceGenerator(3, (n) => n * 3);

console.log(evenNumbers());
console.log(evenNumbers());
console.log(evenNumbers());
console.log(evenNumbers());
console.log(powerOfThree());
console.log(powerOfThree());
console.log(powerOfThree());
console.log(powerOfThree());
console.log(powerOfThree());
