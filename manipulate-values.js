function filterValues(obj, fn) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, value]) => fn(value, key, obj))
  );
}

function mapValues(obj, fn) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [key, fn(value, key, obj)])
  );
}

function reduceValues(obj, fn, iVal) {
  const values = Object.values(obj);
  let accu = iVal !== undefined ? iVal : values[0];
  let start = iVal !== undefined ? 0 : 1;

  for (let i = start; i < values.length; i++) {
    accu = fn(accu, values[i]);
  }
  return accu;
}

