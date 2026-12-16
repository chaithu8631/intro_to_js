const assert = require("node:assert");
const { describe, it } = require("node:test");
const { orderBy } = require("./../02_sort_items");

describe("Partition By", () => {
  it(`should return ["elephant", "ant", "cat"] for ["ant", "elephant", "cat"] , selectValue: length, in desc order `, () => {
    assert.deepStrictEqual(
      orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"),
      ["elephant", "ant", "cat"],
    );
  });
  it("should return [[1, 4, 9, 4], [5]] for [1, 3, 4, 5, 6, 2, 9, 7, 8] , selectValue: value of number , in asc order ", () => {
    assert.deepStrictEqual(
      orderBy([1, 3, 4, 5, 6, 2, 9, 7, 8], (number) => number, "asc"),
      [1, 2, 3, 4, 5, 6, 7, 8, 9],
    );
  });
  it("should return [[1, 4, 9, 4], [5]] for [1, 3, 4, 5, 6, 2, 9, 7, 8] , selectValue: value of number , in desc order ", () => {
    assert.deepStrictEqual(
      orderBy([1, 3, 4, 5, 6, 2, 9, 7, 8], (number) => number, "desc"),
      [9, 8, 7, 6, 5, 4, 3, 2, 1],
    );
  });
});
