import { CircleHelp } from 'lucide-react'

export function StatusBar() {
  return (
    <footer className="statusbar">
      <span>
        <span className="live-dot" /> All systems operational
      </span>
      <span>v0.4.2</span>
      <span>
        <CircleHelp size={14} /> Help
      </span>
    </footer>
  )
}
