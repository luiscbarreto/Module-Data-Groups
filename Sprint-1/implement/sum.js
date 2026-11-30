function sum(elements) {
  let sumArray = 0;
  for (const item of elements) {
    if (typeof item === "number") {
      sumArray += item;
    }
  }
  return sumArray;
}

module.exports = sum;
