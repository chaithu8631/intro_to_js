// some and every
const marks = [85, 72, 91, 32, 68];

console.log(marks.some((score) => score <= 40));

console.log(marks.every((score) => score >= 40));

const usernames = ["alice", "bob", "charlie", "david"];

console.log(usernames.every((username) => username.length >= 3));

const scores = [45, 78, 92, 105, 67];

console.log(scores.some((score) => score >= 100));

console.log("Tracing");
console.log([].some((n) => n > 0));
console.log([].every((n) => n > 0));
console.log([].some((n) => false));
console.log([].every((n) => false));

// flat and flatMap
// const numbers = [1, [2, [3, 4]], [5, [6, 7]]];

// console.log(numbers.flat());
// console.log(numbers.flat(Infinity));

const sentences = ["JavaScript is fun", "Arrays are useful", "Functions are powerful"];

console.log(sentences.flatMap((sentence) => sentence.split(" ")));

// const numbers = [1, 2, 3, 4];
// console.log(numbers.flatMap(number=>[number,number]));

// const numbers = [1, 2, 3, 4, 5];
// console.log(
//   numbers
//     .filter((number) => number % 2 === 0)
//     .flatMap((evenNumber) => [evenNumber, evenNumber * evenNumber]),
// );

const students = [
  { name: "Alice", subjects: ["Math", "Science"] },
  { name: "Bob", subjects: ["English", "History"] },
  { name: "Charlie", subjects: ["Math", "Art"] },
];
console.log(students.flatMap((student) => student.subjects));

// const numbers = [12, 34, 56];
// console.log(
//   numbers.flatMap((number) =>
//     number
//       .toString()
//       .split("")
//       .map((digit) => Number(digit)),
//   ),
// );

const characters = ["H", "E", "L", "L", "O"];
console.log(characters.reduceRight((string, character) => string + character, ""));

// const numbers = [20, 5, 2];

// const result = numbers.reduceRight((acc, n) => {
//   console.log(acc);

//   return acc - n;
// });

// console.log(result);

const numbers = [3, 2, 2];
console.log(numbers.reduceRight((result,number)=>number**result));

const words = ["JavaScript", "is", "interesting"];
console.log(words.reduceRight((string,current)=>string+" "+current));
