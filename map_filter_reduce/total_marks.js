const sum = (marks,total) => marks+total;

const marks = [
  10,20,30,40,50
];

const totalMarks = marks.reduce(sum,0);
console.log(totalMarks);
