import { Code2, Hand, Minus, MousePointer2, Plus, Zap } from 'lucide-react'
import type { Tool } from '../types'

type ToolbarProps = {
  tool: Tool
  zoom: number
  onToolChange: (tool: Tool) => void
  onZoomChange: (zoom: number) => void
  onAddConnection: () => void
}

export function Toolbar({ tool, zoom, onToolChange, onZoomChange, onAddConnection }: ToolbarProps) {
  return (
    <section className="toolbar">
      <div className="tool-group">
        <button
          className={tool === 'select' ? 'tool active' : 'tool'}
          onClick={() => onToolChange('select')}
        >
          <MousePointer2 size={16} />
        </button>
        <button
          className={tool === 'hand' ? 'tool active' : 'tool'}
          onClick={() => onToolChange('hand')}
        >
          <Hand size={16} />
        </button>
      </div>
      <span className="divider" />
      <button className="zoom" onClick={() => onZoomChange(Math.max(25, zoom - 10))}>
        <Minus size={14} />
      </button>
      <span className="zoom-value">{zoom}%</span>
      <button className="zoom" onClick={() => onZoomChange(Math.min(200, zoom + 10))}>
        <Plus size={14} />
      </button>
      <span className="divider" />
      <button className="tool" onClick={onAddConnection}>
        <Zap size={15} />
        <span>Connection</span>
      </button>
      <button className="tool">
        <Code2 size={15} />
        <span>Inspect</span>
      </button>
    </section>
  )
}
