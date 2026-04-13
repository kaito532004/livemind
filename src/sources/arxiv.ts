async function fetchArxiv() {
  const res = await fetch(
    'https://export.arxiv.org/api/query?search_query=cat:cs.AI+OR+cat:cs.LG&sortBy=submittedDate&sortOrder=descending&max_results=15'
  )
  const text = await res.text()
  const entries = text.split('<entry>')
  const items = []

  for (const entry of entries.slice(1)) {
    const title = entry.match(/<title>(.*?)<\/title>/s)?.[1]?.replace(/\s+/g, ' ').trim()
    const url = entry.match(/<id>(.*?)<\/id>/)?.[1]?.trim()
    if (title) items.push({ source: 'arxiv/AI', title, url: url || '' })
  }
  return items
}

module.exports = { fetchArxiv }