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
    getPosition: function () {
      return { ...position };
    },
  };
};

const player = createPlayer(0, 0);
player.moveUp();
player.moveUp();
player.moveRight();
player.moveRight();
console.log(player.getPosition());
player.moveDown();
player.moveLeft();
console.log(player.getPosition());
