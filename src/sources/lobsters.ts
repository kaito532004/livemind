async function fetchLobsters() {
  const res = await fetch('https://lobste.rs/hottest.json', {
    headers: { 'User-Agent': 'livemind/1.0' }
  })
  const data = await res.json()
  return data.slice(0, 10).map((item) => ({
    source: 'Lobsters',
    title: item.title,
    url: item.url || `https://lobste.rs${item.short_id_url}`,
  }))
}

module.exports = { fetchLobsters }