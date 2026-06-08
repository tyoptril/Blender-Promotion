import { useState, useEffect } from 'react'
import ProjectCard from '../components/ProjectCard'
import './Work.css'

export default function Work() {
  const [repos,   setRepos]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [filter,  setFilter]  = useState('ALL')

  const username = import.meta.env.VITE_GITHUB_USERNAME

  /* Fetch repos from GitHub public API */
  useEffect(() => {
    if (!username || username === 'your-github-username') {
      setError('Set VITE_GITHUB_USERNAME in your .env file')
      setLoading(false)
      return
    }
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20`)
      .then(r => {
        if (!r.ok) throw new Error(`GitHub API error: ${r.status}`)
        return r.json()
      })
      .then(data => { setRepos(data); setLoading(false) })
      .catch(e  => { setError(e.message); setLoading(false) })
  }, [username])

  /* Collect unique languages for filter */
  const languages = ['ALL', ...new Set(repos.map(r => r.language).filter(Boolean))]

  const filtered = filter === 'ALL'
    ? repos
    : repos.filter(r => r.language === filter)

  return (
    <main className="work">
      <div className="work__inner">

        {/* Header */}
        <div className="work__header">
          <h1 className="work__title">
            <span className="accent-blue">// </span>REPOSITORIES
          </h1>
          <p className="work__sub">
            Live data from <code>api.github.com/users/{username}/repos</code>
          </p>
        </div>

        {/* Language filter buttons (Event Handler: onClick + onChange) */}
        {!loading && !error && (
          <div className="work__filters">
            {languages.map(lang => (
              <button
                key={lang}
                className={`filter-btn ${filter === lang ? 'filter-btn--active' : ''}`}
                onClick={() => setFilter(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
        )}

        {/* States */}
        {loading && (
          <div className="work__state">
            <div className="spinner" />
            <p>Fetching repositories…</p>
          </div>
        )}

        {error && (
          <div className="work__error blender-panel">
            <span className="accent-red">⚠</span>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="work__count">
              <span className="accent-green">{filtered.length}</span> repos
              {filter !== 'ALL' && <> tagged <span className="accent-blue">{filter}</span></>}
            </p>
            <div className="work__grid">
              {filtered.map(repo => (
                <ProjectCard key={repo.id} repo={repo} />
              ))}
            </div>
          </>
        )}

      </div>
    </main>
  )
}
