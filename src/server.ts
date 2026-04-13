const http = require('http')
const { getLiveContext } = require('./inject')
const { runFetch } = require('./daemon')

const PORT = 3000

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Content-Type', 'application/json')

  if (req.url === '/context') {
    const context = getLiveContext()
    res.end(JSON.stringify({ context, timestamp: new Date().toISOString() }))

  } else if (req.url === '/fetch') {
    await runFetch()
    res.end(JSON.stringify({ ok: true }))

  } else if (req.url === '/health') {
    res.end(JSON.stringify({ status: 'ok' }))

  } else {
    res.statusCode = 404
    res.end(JSON.stringify({ error: 'not found' }))
  }
})

server.listen(PORT, () => {
  console.log(`🌐 LiveMind API running at http://localhost:${PORT}`)
  console.log(`   GET /context  → 今日の情報`)
  console.log(`   GET /fetch    → 今すぐ取得`)
  console.log(`   GET /health   → 死活確認`)
})