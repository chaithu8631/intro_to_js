const createPlayer = function (x, y) {
  let position = { x, y };
  return {
    moveUp: function () {
      position.y += 1;
    },
    moveDown: function () {
      position.y -= 1;
    },
    moveLeft: function () {
      position.x -= 1;
    },
    moveRight: function () {
      position.x += 1;
    },
    reset: function () {
      position = { x, y };
    },
    getPosition: function () {
      return { ...position };
    },
  };
};

const player1 = createPlayer(0, 0);
const player2 = createPlayer(5, 5);
player1.moveUp();
player1.moveUp();
player1.moveRight();
player1.moveRight();
console.log(player1.getPosition());
player1.reset();
console.log(player1.getPosition());
player1.moveDown();
player1.moveLeft();
console.log(player1.getPosition());

player2.moveRight();
player2.moveUp();
console.log(player2.getPosition());
