import { useEffect, useState } from 'react'
import SkillBadge from '../components/SkillBadge'
import './About.css'

const skills = {
  blender: [
    { name: 'Character Animation', level: 90, color: 'blue' },
    { name: 'Rigging & Armatures', level: 82, color: 'blue' },
    { name: 'EEVEE Rendering',     level: 85, color: 'blue' },
    { name: 'Cycles Rendering',    level: 75, color: 'blue' },
    { name: 'Geometry Nodes',      level: 65, color: 'blue' },
    { name: 'Shading / Materials', level: 78, color: 'blue' },
  ],
  vfx: [
    { name: 'Particle Systems', level: 70, color: 'red' },
    { name: 'Fluid Simulation', level: 60, color: 'red' },
    { name: 'Compositing',      level: 72, color: 'red' },
  ],
  code: [
    { name: 'Python Scripting (Blender API)', level: 55, color: 'green' },
    { name: 'JavaScript / React',             level: 70, color: 'green' },
  ],
}

export default function About() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <main className="about">
      <div className="about__inner">

        {/* Panel header */}
        <div className="about__panel-header blender-panel">
          <span className="ph-icon">▸</span>
          <span className="ph-path">
            <span className="accent-blue">Properties</span>
            {' › '}
            <span className="accent-green">Object</span>
            {' › '}
            About
          </span>
        </div>

        <div className="about__grid">
          {/* Bio */}
          <div className="about__bio blender-panel">
            <h2 className="bio-title">
              <span className="accent-blue">// </span>
              {import.meta.env.VITE_OWNER_NAME || 'Animator'}
            </h2>
            <p>
              A passionate 3D animator working exclusively in Blender, bringing characters
              and worlds to life through thoughtful motion. Every animation tells a story —
              from the first blocking pass to the final polished render.
            </p>
            <p>
              Specialising in character animation with a focus on weight, timing, and
              secondary motion. Comfortable across the full Blender pipeline including
              rigging, shading, and compositing.
            </p>
            <div className="bio-stats">
              {[
                { label: 'YEARS EXP',    value: '3+' },
                { label: 'ANIMATIONS',   value: '40+' },
                { label: 'RENDERS',      value: '200+' },
                { label: 'BLENDER VER',  value: '4.x' },
              ].map(s => (
                <div key={s.label} className="stat-box blender-panel">
                  <span className="stat-val accent-blue">{s.value}</span>
                  <span className="stat-lbl">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="about__skills">
            {[
              { label: 'BLENDER', items: skills.blender },
              { label: 'VFX',     items: skills.vfx },
              { label: 'CODE',    items: skills.code },
            ].map(group => (
              <div key={group.label} className="skill-group">
                <p className="skill-group__label">
                  <span className="accent-green">▸</span> {group.label}
                </p>
                <div className="skill-group__list">
                  {group.items.map(s => (
                    <SkillBadge
                      key={s.name}
                      name={s.name}
                      level={mounted ? s.level : 0}
                      color={s.color}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools used */}
        <div className="about__tools blender-panel">
          <p className="tools-label">
            <span className="accent-red">▸</span> TOOLS & SOFTWARE
          </p>
          <div className="tools-list">
            {['Blender 4.x','Cycles','EEVEE','Python','DaVinci Resolve','Krita','VSCode','Git'].map(t => (
              <span key={t} className="tool-chip">{t}</span>
            ))}
          </div>
        </div>

      </div>
    </main>
  )
}
