async function fetchReddit() {
  const subreddits = ['programming', 'MachineLearning', 'artificial']
  const items = []

  for (const sub of subreddits) {
    try {
      const res = await fetch(
        `https://www.reddit.com/r/${sub}/hot.json?limit=5`,
        { headers: { 'User-Agent': 'livemind/1.0' } }
      )
      const data = await res.json()
      for (const post of data?.data?.children || []) {
        items.push({
          source: `Reddit/r/${sub}`,
          title: post.data.title,
          url: `https://reddit.com${post.data.permalink}`,
        })
      }
    } catch { }
  }
  return items
}

module.exports = { fetchReddit }