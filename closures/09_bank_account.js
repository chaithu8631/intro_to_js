const makeAccount = function () {
  let currentAmount = 0;
  return {
    deposit: function (amount) {
      currentAmount += amount;
    },
    withdraw: function (amount) {
      if (amount < currentAmount) {
        currentAmount -= amount;
      }
    },
    balance: function () {
      return currentAmount;
    },
  };
};

const user1Account = makeAccount();
user1Account.deposit(600);
console.log(user1Account.balance());
user1Account.withdraw(45);
console.log(user1Account.balance());
user1Account.deposit(445);
console.log(user1Account.balance());
