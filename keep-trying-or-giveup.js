function retry(count, callback) {
  return async function (...args) {
    let tries = 0;

    while (true) {
      try {
        return await callback(...args);
      } catch (err) {
        if (tries >= count) {
          throw err
        }
        tries++;
      }
    }
  }
}

function timeout(delay, callback) {
  return function (...args) {
    return Promise.race([
      callback(...args),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("timeout")), delay)
      ),
    ]);
  };
}
