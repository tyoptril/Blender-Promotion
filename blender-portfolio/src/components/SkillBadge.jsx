import './SkillBadge.css'

export default function SkillBadge({ name, level = 0, color = 'blue' }) {
  // level: 0-100
  return (
    <div className="skill-badge blender-panel">
      <div className="skill-badge__top">
        <span className="skill-badge__name">{name}</span>
        <span className={`skill-badge__pct accent-${color}`}>{level}%</span>
      </div>
      <div className="skill-badge__bar-bg">
        <div
          className={`skill-badge__bar skill-badge__bar--${color}`}
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}
