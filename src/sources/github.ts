async function fetchGitHubTrending() {
  const since = new Date()
  since.setDate(since.getDate() - 1)
  const dateStr = since.toISOString().split('T')[0]

  const res = await fetch(
    `https://api.github.com/search/repositories?q=created:>${dateStr}&sort=stars&order=desc&per_page=10`,
    { headers: { 'Accept': 'application/vnd.github.v3+json' } }
  )
  const data = await res.json()
  return (data.items || []).map((repo) => ({
    source: 'GitHub',
    title: `${repo.full_name} ★${repo.stargazers_count} - ${repo.description || ''}`,
    url: repo.html_url,
  }))
}

module.exports = { fetchGitHubTrending }