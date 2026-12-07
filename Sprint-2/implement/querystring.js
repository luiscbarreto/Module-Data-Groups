function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    const equalSignIndex = pair.indexOf("=");
    const key = pair.slice(0, equalSignIndex);
    const value = pair.slice(equalSignIndex + 1);
    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
