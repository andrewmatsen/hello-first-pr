const assert = require("assert");
const { greet } = require("./greet");

assert.strictEqual(greet("Andrew"), "Hello, Andrew!");
assert.strictEqual(greet(), "Hello, stranger!");

console.log("All tests passed.");
