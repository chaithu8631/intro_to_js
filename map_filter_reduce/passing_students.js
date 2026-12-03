const isPassed = (student) => student.score >= 40;

const students = [
  { name: "chaithu", score: 99 },
  { name: "dog", score: 50 },
  { name: "cat", score: 10 },
];

const passedStudents = students.filter(isPassed);
console.log(passedStudents);
