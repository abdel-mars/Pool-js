import http from 'node:http'
import { writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const port = 5000
const allowed = new Set(['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young'])
const secret = 'abracadabra'

await mkdir('guests', { recursive: true })

const unauthorized = res => {
  res.statusCode = 401
  res.end('Authorization Required')
}

const ok = (res, obj) => {
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(obj))
}

const validAuth = req => {
  const h = req.headers.authorization
  if (!h || !h.startsWith('Basic ')) return false
  let pair = ''
  try {
    pair = Buffer.from(h.slice(6), 'base64').toString()
  } catch {
    return false
  }
  const i = pair.indexOf(':')
  if (i < 0) return false
  const user = pair.slice(0, i)
  const pwd = pair.slice(i + 1)
  return allowed.has(user) && pwd === secret
}

const getJson = async req => {
  const fromHeader = req.headers.body
  if (typeof fromHeader === 'string') {
    try {
      return JSON.parse(fromHeader)
    } catch {}
  }
  const chunks = []
  for await (const c of req) chunks.push(c)
  const raw = Buffer.concat(chunks).toString()
  try {
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'POST') return unauthorized(res)
  if (!validAuth(req)) return unauthorized(res)
  const name = decodeURIComponent((req.url || '').replace(/^\/+/, ''))
  if (!name) return unauthorized(res)
  const body = await getJson(req)
  await writeFile(join('guests', `${name}.json`), JSON.stringify(body))
  ok(res, body)
})

server.on('error', err => {
  if (err && err.code === 'EADDRINUSE') process.exit(1)
  throw err
})

process.on('SIGTERM', () => server.close(() => process.exit(0)))
process.on('SIGINT', () => server.close(() => process.exit(0)))

server.listen(port, () => {
  console.log(`listening on ${port}`)
})
