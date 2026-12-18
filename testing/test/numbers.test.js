const assert = require("node:assert");
const { describe, it } = require("node:test");
const { isPrime } = require("../numbers");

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
