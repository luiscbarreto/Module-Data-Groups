// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

/* function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj.key = value;
  }

  return invertedObj;
}
console.log(invert({ a: 1, b: 2 })); */
// a) What is the current return value when invert is called with { a : 1 }
// The current return is { key: 1}

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// The current return is { key: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}
// The target return would be { 1: a, 2: b}

// c) What does Object.entries return? Why is it needed in this program?
/* Object.entries mutates the given object into an array of pairs. 
 It's necessary for being able to iterate the array with a loop.*/

// d) Explain why the current return value is different from the target output
// Because it's not actually inverting the keys and values, but just assigning them in the object in the same order.
// e) Fix the implementation of invert (and write tests to prove it's fixed!)

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;
