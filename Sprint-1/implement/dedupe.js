function dedupe(array) {
  let newArray = [];
  for (const item of array) {
    if (!newArray.includes(item)) {
      newArray.push(item);
    }
  }
  return newArray;
}

module.exports = dedupe;
