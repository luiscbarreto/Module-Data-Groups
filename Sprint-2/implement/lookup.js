function createLookup(countryCurrencyPairs) {
  const pair = {};
  for (const item of countryCurrencyPairs) {
    const country = item[0];
    const currency = item[1];
    pair[country] = currency;
  }
  return pair;
}

module.exports = createLookup;
