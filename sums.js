
function sums(n) {
  const res = [];

  function backtrack(rem, path, start) {
    if (rem === 0) {
      if (path.length > 1) res.push([...path]);
      return;
    }

    for (let i = start; i <= rem; i++) {
      path.push(i);
      backtrack(rem - i, path, i);
      // console.log("path ", path)
      path.pop();
    }
  }
  backtrack(n, [], 1);
  return res;
}

// console.log(sums(4));
// 