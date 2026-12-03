const names = (student) => student.name;
const isPassed = (student) => student.marks >= 50;
const sum = (accumulator, current) => ({
  total: current + accumulator.total,
  count: accumulator.count + 1,
});
const average = (student) => {
  const { total, count } = student.marks.reduce(sum, { total: 0, count: 0 });
  return { ...student, marks: total / count };
};
const students = [
  { name: "Amit", marks: [75, 80, 90] },
  { name: "Priya", marks: [30, 35, 40] },
  { name: "Rahul", marks: [85, 90, 95] },
  { name: "Neha", marks: [45, 50, 55] },
];
const passedStudentNames = students.map(average).filter(isPassed).map(names);

console.log(passedStudentNames);
