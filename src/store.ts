const fs = require('fs')
const path = require('path')
const os = require('os')

const DIR = path.join(os.homedir(), '.livemind')
const FILE = path.join(DIR, 'data.json')

function load() {
  try {
    fs.mkdirSync(DIR, { recursive: true })
    if (!fs.existsSync(FILE)) return []
    return JSON.parse(fs.readFileSync(FILE, 'utf-8'))
  } catch {
    return []
  }
}

function save(items) {
  fs.mkdirSync(DIR, { recursive: true })
  fs.writeFileSync(FILE, JSON.stringify(items, null, 2))
}

function saveItems(items) {
  const existing = load()
  const newItems = items.map(i => ({
    ...i,
    fetched_at: new Date().toISOString()
  }))
  save([...newItems, ...existing].slice(0, 200))
}

function getRecentItems(limit = 20) {
  const items = load().slice(0, limit)
  return items.map(r =>
    `[${r.source}] ${r.title}${r.url ? ' (' + r.url + ')' : ''}`
  ).join('\n')
}

function clearOld() {
  const cutoff = new Date()
  cutoff.setHours(cutoff.getHours() - 24)
  const items = load().filter(i =>
    new Date(i.fetched_at) > cutoff
  )
  save(items)
}

module.exports = { saveItems, getRecentItems, clearOld }