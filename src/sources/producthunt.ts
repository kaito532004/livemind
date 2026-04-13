async function fetchProductHunt() {
  const query = `{
    posts(first: 10, order: VOTES) {
      edges {
        node {
          name
          tagline
          url
          votesCount
        }
      }
    }
  }`

  try {
    const res = await fetch('https://api.producthunt.com/v2/api/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + (process.env.PH_TOKEN || ''),
      },
      body: JSON.stringify({ query }),
    })
    const data = await res.json()
    const posts = data?.data?.posts?.edges || []
    return posts.map(({ node }) => ({
      source: 'ProductHunt',
      title: `${node.name} - ${node.tagline} (▲${node.votesCount})`,
      url: node.url,
    }))
  } catch {
    return []
  }
}

module.exports = { fetchProductHunt }