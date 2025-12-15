function filterEntries(obj, fn) {
  return Object.fromEntries(
    Object.entries(obj).filter(([k, v]) => fn([k, v]))
  );
}

function mapEntries(obj, fn) {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => fn([k, v]))
  );
}

function reduceEntries(obj, fn, initial) {
  const entries = Object.entries(obj);
  return initial !== undefined
    ? entries.reduce((acc, entry) => fn(acc, entry), initial)
    : entries.reduce(fn);
}

function totalCalories(cart) {
  const total = reduceEntries(cart, (acc, [item, grams]) => {
    const cal = nutritionDB[item]?.calories || 0;
    return acc + (grams * cal) / 100;
  }, 0);
  return +total.toFixed(1);
}


function lowCarbs(cart) {
  return filterEntries(cart, ([item, grams]) => {
    const carbs = nutritionDB[item]?.carbs || 0;
    return (grams * carbs) / 100 < 50;
  });
}

function cartTotal(cart) {
  return mapEntries(cart, ([item, grams]) => {
    const data = nutritionDB[item];
    const result = {};
    for (const nutrient in data) {
      result[nutrient] = +(data[nutrient] * grams / 100).toFixed(3);
    }
    return [item, result];
  });
}