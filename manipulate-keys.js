function filterKeys(obj, fn) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, _]) => fn(key))
  );
}

function mapKeys(obj, fn) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, val]) => [fn(key), val])
  );
}

function reduceKeys(obj, fn, i) {
  const keys = Object.keys(obj);
  if (i !== undefined) {
    return keys.reduce(fn, i);
  }
  return keys.reduce(fn);
}
