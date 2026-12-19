const fibonacci = function () {
  // It should remember the previous two numbers and produce the next number every time it is called.
  let currentValue = 0;
  let nextValue = 1;
  return function (){
    const prevValue = currentValue;
    currentValue = nextValue;
    nextValue = prevValue+currentValue;
    return prevValue;
  }
}

const fibonacci_series = fibonacci();

console.log(fibonacci_series());
console.log(fibonacci_series());
console.log(fibonacci_series());
console.log(fibonacci_series());
console.log(fibonacci_series());
console.log(fibonacci_series());
console.log(fibonacci_series());
console.log(fibonacci_series());
