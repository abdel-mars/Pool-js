function all(obj) {
  return new Promise((resolve, reject) => {
    const keys = Object.keys(obj);
    const count = keys.length;

    if (count === 0) {
      resolve({});
      return;
    }

    const results = {};
    let remaining = count;

    for (const key of keys) {
      Promise.resolve(obj[key]).then(
        (value) => {
          results[key] = value;
          if (--remaining === 0) resolve(results);
        },
        (err) => reject(err)
      );
    }
  });
}
