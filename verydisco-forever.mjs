import { writeFile } from 'fs'
import verydisco from './verydisco.mjs'
const input = process.argv[2]
const words = input.split(' ')

const discoWords = words.map(word => {
  const a = Math.ceil(word.length / 2)
  const first = word.slice(0, a)
  const second = word.slice(a)
  const res= second + first
  return res
})
const res = discoWords.join(' ')

writeFile('verydisco-forever.txt', res, (err) => {
  if (err) {
    console.error(err)
  }
})
