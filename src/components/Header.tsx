import { GitBranch, Redo2, Sparkles, Undo2 } from 'lucide-react'

export function Header() {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">
          <GitBranch size={17} />
        </div>
        <strong>Plotter</strong>
        <span className="crumb">/</span>
        <span className="muted">Untitled canvas</span>
        <span className="saved">Saved</span>
      </div>
      <div className="top-actions">
        <button className="icon-btn">
          <Undo2 size={16} />
        </button>
        <button className="icon-btn">
          <Redo2 size={16} />
        </button>
        <span className="divider" />
        <button className="avatar">S</button>
        <button className="share">Share</button>
        <button className="primary">
          <Sparkles size={14} /> Run flow
        </button>
      </div>
    </header>
  )
}
