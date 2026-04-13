async function fetchRedditAI() {
  const subreddits = [
    'OpenAI',
    'LocalLLaMA',
    'ClaudeAI',
    'artificial',
    'MachineLearning',
    'startups',
    'SideProject',
    'entrepreneur',
    'webdev',
    'programming',
    'technology',
    'singularity',
  ]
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
    await new Promise(r => setTimeout(r, 200))
  }
  return items
}

module.exports = { fetchRedditAI }