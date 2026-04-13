async function fetchHackerNews() {
  const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json')
  const ids = await res.json()

  const items = await Promise.all(
    ids.slice(0, 10).map(async (id) => {
      const r = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
      const item = await r.json()
      return {
        source: 'HackerNews',
        title: item.title || '',
        url: item.url || `https://news.ycombinator.com/item?id=${id}`,
      }
    })
  )
  return items.filter(i => i.title)
}

module.exports = { fetchHackerNews }