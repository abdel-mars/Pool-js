function race(promises) {
  return new Promise((resolve, reject) => {
    for (const p of promises) {
      Promise.resolve(p).then(resolve, reject)
    }
  })
}

function some(promises, count) {
  if (!promises || promises.length === 0) return Promise.resolve([])
  if (count <= 0) return Promise.resolve([])
  return new Promise((resolve) => {
    const selected = new Array(promises.length).fill(false)
    const values = new Array(promises.length)
    let picked = 0
    let pending = promises.length
    let done = false

    const resolveOrdered = () => {
      const out = []
      for (let i = 0; i < values.length; i++) {
        if (selected[i]) out.push(values[i])
        if (out.length === count) break
      }
      return out
    }

    promises.forEach((p, i) => {
      Promise.resolve(p).then(
        (val) => {
          if (done) return
          if (!selected[i] && picked < count) {
            selected[i] = true
            values[i] = val
            picked++
            if (picked === count) {
              done = true
              resolve(resolveOrdered())
              return
            }
          }
          if (--pending === 0 && !done) {
            done = true
            resolve(resolveOrdered())
          }
        },
        () => {
          if (done) return
          if (--pending === 0 && !done) {
            done = true
            resolve(resolveOrdered())
          }
        }
      )
    })
  })
}
