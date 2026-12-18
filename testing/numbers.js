const isPrime = (number) => {
  if (number < 2) {
    return false;
  }

  for (let divisor = 2; divisor < number; divisor = divisor + 1) {
    if (number % divisor === 0) {
      return false;
    }
  }

  return true;
};

module.exports = { isPrime };
