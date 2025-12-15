const input = process.argv[2]


const words = input.split(' ')

const discoWords = words.map(word => {
  const a = Math.ceil(word.length / 2)
  const first = word.slice(0, a)
  const second = word.slice(a)
  return second + first
})

console.log(discoWords.join(' '))

export default discoWords