const assert = require("node:assert");
const { describe, it } = require("node:test");
const { partitionBy } = require("./../01_consecutive_groups");

describe("Partition By", () => {
  it("should return [[1,3],[2,4],[5]] for [1,3,2,4,5] , selectKey: odds ", () => {
    assert.deepStrictEqual(
      partitionBy([1, 3, 2, 4, 5], (n) => n % 2 === 1),
      [[1, 3], [2, 4], [5]],
    );
  });
  it("should return [[1, 4, 9, 4], [5]] for [1, 4, 9, 4, 5] , selectKey: perfectSquareRoots ", () => {
    assert.deepStrictEqual(
      partitionBy([1, 4, 9, 4, 5], (n) => n ** 0.5 === Math.round(n ** 0.5)),
      [[1, 4, 9, 4], [5]],
    );
  });
  it("should return [[-1, -4], [9, 4, 5, 0, 1, 2], [-5]] for [-1, -4, 9, 4, 5, 0, 1, 2, -5] , selectKey: negatives ", () => {
    assert.deepStrictEqual(
      partitionBy([-1, -4, 9, 4, 5, 0, 1, 2, -5], (n) => n < 0),
      [[-1, -4], [9, 4, 5, 0, 1, 2], [-5]],
    );
  });
});
