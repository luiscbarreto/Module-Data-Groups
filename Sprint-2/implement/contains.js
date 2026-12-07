function contains(obj, property) {
  if (typeof obj !== "object") {
    return false;
  }
  return Object.hasOwn(obj, property);
}

module.exports = contains;
