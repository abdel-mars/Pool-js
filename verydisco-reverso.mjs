import { readFile } from 'fs'

const fileName = process.argv[2]

readFile(fileName, 'utf8', (err, data) => {
  if (err) {
    console.error(err)
    return
  }

  try {
    const words = data.trim().split(' ')
    const orgW = words.map(word => {
      const a = Math.floor(word.length / 2)
      const first = word.slice(a)
      const second = word.slice(0, a)
      return first + second
    })

    const res = orgW.join(' ')
    console.log(res)
  } catch (e) {
    console.error(e)
  }
})