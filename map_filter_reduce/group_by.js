const groupTasksByStatus = (tasks) => {
  return tasks.status;
};

const tasks = [
  { title: "Read the lesson", status: "done" },
  { title: "Write tests", status: "todo" },
  { title: "Run the examples", status: "done" },
];

console.log(Object.groupBy(tasks, groupTasksByStatus));

const groupWordsByFirstLetter = (words) => {
  return words[0];
};
const words = ["cat", "cow", "dog", "duck", "egg", "cake "];
console.log(Object.groupBy(words, groupWordsByFirstLetter));

const groupTemperatures = (temperatures) => {
  if (temperatures > 0) {
    return "aboveFreezing";
  }
  if (temperatures < 0) {
    return "belowFreezing";
  }
  return "freezing";
};

const temperatures = [-2, 0, 4, -5, 0];
console.log(Object.groupBy(temperatures, groupTemperatures));
