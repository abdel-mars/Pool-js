function series(fns) {
  return fns.reduce(
    (promise, fn) =>
      promise.then(async (res) => {
        const val = await fn()
        return [...res, val]
      }),
    Promise.resolve([])
  )
}
