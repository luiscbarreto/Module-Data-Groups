const invert = require("./invert.js");

test("given an objects swaps the keys and values in the object", () => {
  expect(invert({ x: 10, y: 20 })).toEqual({ 10: "x", 20: "y" });
});

test("given an empty object returns an empty object", () => {
  expect(invert({})).toEqual({});
});
