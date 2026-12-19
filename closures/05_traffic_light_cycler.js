const createCycler = function (array) {
  let currentIndex = 0;
  return function () {
    currentIndex = (currentIndex + 1) % 3;
    return array[currentIndex];
  };
};

const trafficCycler = createCycler(["red", "yellow", "green"]);
console.log(trafficCycler());
console.log(trafficCycler());
console.log(trafficCycler());
console.log(trafficCycler());
console.log(trafficCycler());
console.log(trafficCycler());
