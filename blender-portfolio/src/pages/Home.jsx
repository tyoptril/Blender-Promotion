import { useEffect, useState, useRef } from 'react'
import VideoSlot from '../components/VideoSlot'
import './Home.css'

/* ── Blender viewport SVG background ── */
function BlenderViewportBg() {
  return (
    <svg className="vp-bg" viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      {/* Grid lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 28} x2="900" y2={i * 28} stroke="#2a2a2a" strokeWidth="1"/>
      ))}
      {Array.from({ length: 35 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 28} y1="0" x2={i * 28} y2="500" stroke="#2a2a2a" strokeWidth="1"/>
      ))}
      {/* Center axes */}
      <line x1="0" y1="250" x2="900" y2="250" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="450" y1="0"  x2="450" y2="500" stroke="#3a3a3a" strokeWidth="1.5"/>
      {/* Cursor dot */}
      <circle cx="450" cy="250" r="4" fill="none" stroke="#555" strokeWidth="1"/>
      <line x1="440" y1="250" x2="460" y2="250" stroke="#555" strokeWidth="1"/>
      <line x1="450" y1="240" x2="450" y2="260" stroke="#555" strokeWidth="1"/>
      {/* Wireframe cube suggestion */}
      <g stroke="#2e3a4a" strokeWidth="1" fill="none" opacity="0.7">
        <rect x="260" y="120" width="180" height="160"/>
        <rect x="300" y="90"  width="180" height="160"/>
        <line x1="260" y1="120" x2="300" y2="90"/>
        <line x1="440" y1="120" x2="480" y2="90"/>
        <line x1="440" y1="280" x2="480" y2="250"/>
        <line x1="260" y1="280" x2="300" y2="250"/>
      </g>
      {/* Origin indicator */}
      <line x1="450" y1="250" x2="510" y2="250" stroke="#e02020" strokeWidth="1.5"/>
      <line x1="450" y1="250" x2="450" y2="190" stroke="#44cc44" strokeWidth="1.5"/>
      <line x1="450" y1="250" x2="480" y2="220" stroke="#4488ff" strokeWidth="1" strokeDasharray="4 2"/>
    </svg>
  )
}

/* ── Blender explanation card ── */
function BlenderCard({ icon, title, body, delay }) {
  return (
    <div className="bcard blender-panel" style={{ animationDelay: delay }}>
      <div className="bcard__icon">{icon}</div>
      <h3 className="bcard__title">{title}</h3>
      <p className="bcard__body">{body}</p>
    </div>
  )
}

export default function Home() {
  const [visible, setVisible]   = useState(false)
  const [typedText, setTypedText] = useState('')
  const heroRef = useRef(null)

  const fullText = import.meta.env.VITE_OWNER_NAME
    ? `${import.meta.env.VITE_OWNER_NAME} — Blender Animator`
    : 'Blender Animator & 3D Artist'

  /* Trigger hero animation on mount */
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  /* Typewriter effect */
  useEffect(() => {
    if (!visible) return
    let i = 0
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1))
      i++
      if (i === fullText.length) clearInterval(interval)
    }, 45)
    return () => clearInterval(interval)
  }, [visible])


  
  /* Scroll fade-in for sections */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('in-view')
      }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.fade-section').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const blenderCards = [
    {
      icon: '⬡',
      title: 'What is Blender?',
      body: 'Blender is a free, open-source 3D creation suite supporting the full pipeline — modeling, rigging, animation, simulation, rendering, compositing, and motion tracking.',
    },
    {
      icon: '◎',
      title: 'Animation Pipeline',
      body: 'From blocking to polishing, Blender\'s NLA editor, Graph Editor, and Dope Sheet give animators precise control over every keyframe and curve.',
    },
    {
      icon: '▣',
      title: 'Rendering',
      body: 'Using Cycles and EEVEE, Blender delivers photorealistic and real-time renders. Every scene starts as a wireframe — and becomes a world.',
    },
    {
      icon: '⬖',
      title: 'Rigging & Armatures',
      body: 'Bone-based armatures with inverse kinematics, shape keys, and drivers let you breathe life into any character model with expressive, fluid motion.',
    },
  ]

  /* 4 video slots — put your video files in /public */
  const videos = [
    { title: 'Showreel 2025',    src: '/Showreel.mp4' },
    { title: 'Character Anim',   src: '/Character.mp4' },
    { title: 'VFX Breakdown',    src: '/Loop.mp4' },
    { title: 'Loop Animation',   src: '/VFX.mp4' },
  ]

  return (
    <main className="home">
      {/* ── HERO ── */}
      <section className={`hero ${visible ? 'hero--visible' : ''}`} ref={heroRef}>
        <BlenderViewportBg />

        {/* Top-left corner labels — viewport style */}
        <div className="hero__corner-tl">
          <span className="vp-mode">PERSPECTIVE</span>
          <span className="vp-engine">EEVEE</span>
        </div>
        <div className="hero__corner-tr">
          <span className="vp-stat">verts: 1,204</span>
          <span className="vp-stat">faces: 602</span>
        </div>

        <div className="hero__content">
          {/* LEFT — Text */}
          <div className="hero__left">
            <p className="hero__pre">
              <span className="accent-green">▸</span> PORTFOLIO
            </p>
            <h1 className="hero__name">{import.meta.env.VITE_OWNER_NAME || 'Your Name'}</h1>
            <p className="hero__typewriter">
              {typedText}
              <span className="cursor">|</span>
            </p>
            <p className="hero__desc">
              Crafting motion in three dimensions — character animation,
              VFX breakdowns, and loop sequences built entirely in Blender.
            </p>
            <div className="hero__cta">
              <a href="/work" className="btn btn--primary">VIEW WORK</a>
              <a href="/contact" className="btn btn--ghost">CONTACT</a>
            </div>
          </div>

          {/* RIGHT — Character image */}
          <div className="hero__right">
            <div className="hero__img-frame">
              <div className="frame-label">character.001</div>
              <img
                src="/character.png"
                alt="Blender character model"
                className="hero__img"
                draggable={false}
              />
              {/* Axis gizmo overlay */}
              <div className="axis-gizmo">
                <span className="ag-x">X</span>
                <span className="ag-y">Y</span>
                <span className="ag-z">Z</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom viewport bar */}
        <div className="hero__viewport-bar">
          <span>Object Mode</span>
          <span>Frame: 001</span>
          <span>Blender 4.x</span>
          <span className="vb-fps accent-green">24 FPS</span>
        </div>
      </section>

      {/* ── BLENDER EXPLANATION ── */}
      <section className="explain-section fade-section">
        <div className="section-header">
          <span className="sh-line" />
          <h2 className="sh-title">
            <span className="accent-blue">//</span> THE CRAFT
          </h2>
          <span className="sh-line" />
        </div>
        <p className="explain-intro">
          Every animation begins as geometry — vertices, edges, faces.
          Through rigging, keyframing, and rendering, they become stories.
        </p>
        <div className="bcard-grid">
          {blenderCards.map((card, i) => (
            <BlenderCard
              key={card.title}
              {...card}
              delay={`${i * 0.1}s`}
            />
          ))}
        </div>
      </section>

      {/* ── VIDEO SHOWCASE ── */}
      <section className="videos-section fade-section">
        <div className="section-header">
          <span className="sh-line" />
          <h2 className="sh-title">
            <span className="accent-red">//</span> ANIMATIONS
          </h2>
          <span className="sh-line" />
        </div>
        <p className="explain-intro">
          My Personal <code>Animation</code> Project. Check out some of my <code>Animation</code> And who know i could make your <code>version</code>ode of sudgestion. Feel free sharing your <code>idea</code>, because of that i maybe could <code>animate</code> it to life!
        </p>
        <div className="videos-grid">
          {videos.map((v, i) => (
            <VideoSlot key={i} index={i} title={v.title} src={v.src} />
          ))}
        </div>
      </section>
    </main>
  )
}
