const { getRecentItems } = require('./store')

function getLiveContext() {
  const items = getRecentItems(20)
  return `## Today's real-time context (via LiveMind)\n${items}\n\n---`
}

module.exports = { getLiveContext }