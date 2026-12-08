function tally(items) {
  if (!Array.isArray(items)) {
    return "Error, input is not an array";
  }
  const times = {};

  for (const item of items) {
    if (Object.hasOwn(times, item)) {
      times[item] += 1;
    } else {
      times[item] = 1;
    }
  }
  return times;
}

module.exports = tally;
