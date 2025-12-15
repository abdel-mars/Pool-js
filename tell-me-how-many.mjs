import { readdir } from 'fs'
import { resolve } from 'path'

const arg = process.argv[2]

const dirPath =  arg ? resolve(arg) : process.cwd()

readdir(dirPath, (err, files) => {
  if (err) {
    console.error(err)
    return
  }

  console.log(files.length)
})
