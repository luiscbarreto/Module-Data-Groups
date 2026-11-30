function findMax(elements) {
  let max = -Infinity;
  for (const item of elements) {
    if (typeof item === "number" && item > max) {
      max = item;
    }
  }
  return max;
}

module.exports = findMax;
