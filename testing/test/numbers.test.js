const assert = require("node:assert");
const { describe, it } = require("node:test");
const { isPrime, fibonacci } = require("../numbers");

describe("isPrime", () => {
  it("should return false for 1", () => {
    assert.strictEqual(isPrime(1), false);
  });

  it("should return true for 2, the smallest prime", () => {
    assert.strictEqual(isPrime(2), true);
  });

  it("should return true for 7", () => {
    assert.strictEqual(isPrime(7), true);
  });

  it("should return false for 9, which is 3 times 3", () => {
    assert.strictEqual(isPrime(9), false);
  });
});

describe("fibonacci", () => {
  it("should return an empty array when count is 0", () => {
    assert.deepStrictEqual(fibonacci(0), []);
  });

  it("should return [0] when count is 1", () => {
    assert.deepStrictEqual(fibonacci(1), [0]);
  });

  it("should return the first 7 terms when count is 7", () => {
    assert.deepStrictEqual(fibonacci(7), [0, 1, 1, 2, 3, 5, 8]);
  });
});
