async function fetchGitHubWeekly() {
  const since = new Date()
  since.setDate(since.getDate() - 7)
  const dateStr = since.toISOString().split('T')[0]

  const res = await fetch(
    `https://api.github.com/search/repositories?q=created:>${dateStr}&sort=stars&order=desc&per_page=15`,
    { headers: { 'Accept': 'application/vnd.github.v3+json' } }
  )
  const data = await res.json()
  return (data.items || []).map((repo) => ({
    source: 'GitHub/weekly',
    title: `${repo.full_name} ★${repo.stargazers_count} - ${repo.description || ''}`,
    url: repo.html_url,
  }))
}

async function fetchGitHubAI() {
  const res = await fetch(
    `https://api.github.com/search/repositories?q=topic:llm+topic:ai-agent&sort=stars&order=desc&per_page=10`,
    { headers: { 'Accept': 'application/vnd.github.v3+json' } }
  )
  const data = await res.json()
  return (data.items || []).map((repo) => ({
    source: 'GitHub/AI',
    title: `${repo.full_name} ★${repo.stargazers_count} - ${repo.description || ''}`,
    url: repo.html_url,
  }))
}

module.exports = { fetchGitHubWeekly, fetchGitHubAI }