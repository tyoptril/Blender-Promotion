import { useState } from 'react'
import './VideoSlot.css'

export default function VideoSlot({ src, title, index }) {
  const [hovered, setHovered] = useState(false)

  const labels = ['A', 'B', 'C', 'D']
  const label  = labels[index] || String(index + 1)

  return (
    <div
      className={`video-slot blender-panel ${hovered ? 'video-slot--hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top bar mimicking Blender's viewport header */}
      <div className="video-slot__header">
        <span className="vs-label">{label}</span>
        <span className="vs-type">VIDEO_SEQUENCE</span>
        <span className="vs-idx">#{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="video-slot__screen">
        {src ? (
          <video
            autoPlay
            muted
            loop
            controls
            preload="metadata"
            className="video-slot__video"
          >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="video-slot__placeholder">
            {/* Blender viewport-like crosshair */}
            <div className="vp-crosshair">
              <div className="vp-h" />
              <div className="vp-v" />
              <div className="vp-circle" />
            </div>
            <p className="vp-hint">
              Place <code>/public/{title || `video_${index + 1}.mp4`}</code>
            </p>
            <p className="vp-sub">and pass it as <code>src</code> prop</p>
          </div>
        )}
      </div>

      <div className="video-slot__footer">
        <span>{title || `Animation ${label}`}</span>
        <span className="vs-status">{src ? '● LOADED' : '○ EMPTY'}</span>
      </div>
    </div>
  )
}
