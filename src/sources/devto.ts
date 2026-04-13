async function fetchDevTo() {
  const res = await fetch(
    'https://dev.to/api/articles?per_page=15&top=1',
    { headers: { 'User-Agent': 'livemind/1.0' } }
  )
  const data = await res.json()
  return data.map((a) => ({
    source: 'DEV.to',
    title: a.title,
    url: a.url,
  }))
}

module.exports = { fetchDevTo }