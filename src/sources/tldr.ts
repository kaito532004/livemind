async function fetchTldrTech() {
  try {
    const res = await fetch('https://tldr.tech/api/v1/newsletters/tldr/issues/latest', {
      headers: { 'User-Agent': 'livemind/1.0' }
    })
    const data = await res.json()
    const items = data?.articles || []
    return items.slice(0, 10).map((a) => ({
      source: 'TLDR Tech',
      title: a.title,
      url: a.url || '',
    }))
  } catch {
    return []
  }
}

module.exports = { fetchTldrTech }