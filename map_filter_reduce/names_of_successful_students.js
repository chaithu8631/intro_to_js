const names = (student) => student.name;
const isPassed = (student) => student.score >= 40;

const students = [
  { name: "chaithu", score: 99 },
  { name: "pandu", score: 50 },
  { name: "cat", score: 10 },
];

const passedStudents = students.filter(isPassed);
const passedStudentNames = passedStudents.map(names);
console.log(passedStudentNames);
