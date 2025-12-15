import { readdir } from 'fs/promises'
import { resolve, parse } from 'path'
import { exit } from 'process'

const arg = process.argv[2]

const dirPath = arg ? resolve(arg) : process.cwd()

try {
  const files = await readdir(dirPath)

  const guests = files.map(filename => {
    const name = parse(filename).name 
    const [firstname, lastname] = name.split('_')
    return `${lastname} ${firstname}`
  })

  guests.sort()

  guests.forEach((guest, index) => {
    console.log(`${index + 1}. ${guest}`)
  })

} catch (err) {
  console.error(err.message)
  exit(1)
}
