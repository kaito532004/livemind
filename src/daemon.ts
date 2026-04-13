const { fetchHackerNews } = require('./sources/hackernews')
const { fetchGitHubTrending } = require('./sources/github')
const { fetchGitHubWeekly, fetchGitHubAI } = require('./sources/githubtrending2')
const { fetchReddit } = require('./sources/reddit')
const { fetchRedditAI } = require('./sources/reddit2')
const { fetchArxiv } = require('./sources/arxiv')
const { fetchDevTo } = require('./sources/devto')
const { fetchLobsters } = require('./sources/lobsters')
const { saveItems, clearOld } = require('./store')

async function runFetch() {
  console.log('🔄 Fetching latest context...')
  clearOld()

  const results = await Promise.allSettled([
    fetchHackerNews(),
    fetchGitHubTrending(),
    fetchGitHubWeekly(),
    fetchGitHubAI(),
    fetchReddit(),
    fetchRedditAI(),
    fetchArxiv(),
    fetchDevTo(),
    fetchLobsters(),
  ])

  const allItems = results
    .filter(r => r.status === 'fulfilled')
    .flatMap(r => (r as any).value)

  saveItems(allItems)
  console.log(`✅ Saved ${allItems.length} items from ${results.filter(r => r.status === 'fulfilled').length} sources`)
}

function startDaemon(intervalMinutes = 30) {
  runFetch()
  setInterval(runFetch, intervalMinutes * 60 * 1000)
  console.log(`🚀 LiveMind daemon running (every ${intervalMinutes}min)`)
}

module.exports = { runFetch, startDaemon }