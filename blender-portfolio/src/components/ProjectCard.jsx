import './ProjectCard.css'

export default function ProjectCard({ repo }) {
  const langColors = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python:     '#3572A5',
    HTML:       '#e34c26',
    CSS:        '#563d7c',
    Rust:       '#dea584',
    default:    '#888',
  }

  const color = langColors[repo.language] || langColors.default

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card blender-panel"
    >
      {/* Header bar like a Blender panel title */}
      <div className="project-card__header">
        <span className="project-card__icon">▸</span>
        <span className="project-card__name">{repo.name}</span>
        {repo.fork && <span className="project-card__fork-badge">fork</span>}
      </div>

      <p className="project-card__desc">
        {repo.description || 'No description provided.'}
      </p>

      <div className="project-card__footer">
        {repo.language && (
          <span className="project-card__lang">
            <span className="lang-dot" style={{ background: color }} />
            {repo.language}
          </span>
        )}
        <span className="project-card__stars">
          ★ {repo.stargazers_count}
        </span>
        <span className="project-card__forks">
          ⑂ {repo.forks_count}
        </span>
      </div>
    </a>
  )
}
