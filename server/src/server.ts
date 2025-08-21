import express from 'express'
import cors from 'cors'


const app = express()
app.use(express.json())


const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || '*'
if (FRONTEND_ORIGIN === '*') {
app.use(cors())
} else {
app.use(cors({ origin: FRONTEND_ORIGIN }))
}


const PORT = Number(process.env.PORT || 5174)
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY
const GOOGLE_CSE_ID = process.env.GOOGLE_CSE_ID


if (!GOOGLE_API_KEY || !GOOGLE_CSE_ID) {
console.error('Missing GOOGLE_API_KEY or GOOGLE_CSE_ID')
process.exit(1)
}


app.get('/api/health', (_req, res) => res.json({ ok: true }))


app.get('/api/search', async (req, res) => {
const q = String(req.query.q || '').trim()
if (!q) return res.status(400).json({ error: 'Missing q' })


const url = new URL('https://www.googleapis.com/customsearch/v1')
url.searchParams.set('q', q)
url.searchParams.set('key', GOOGLE_API_KEY)
url.searchParams.set('cx', GOOGLE_CSE_ID)


try {
const r = await fetch(url.toString())
const data = await r.json()
res.json(data)
} catch (err) {
console.error(err)
res.status(500).json({ error: 'Failed to fetch search results' })
}
})


app.listen(PORT, () => {
console.log(`API server listening on http://localhost:${PORT}`)
})