import { Settings2, X } from 'lucide-react'
import type { Block, Connection } from '../types'

type InspectorProps = {
  active: Connection | undefined
  activeBlock: Block | undefined
  onClose: () => void
  onUpdate: (patch: Partial<Connection>) => void
  onUpdateBlock: (patch: Partial<Block>) => void
  onDelete: () => void
}

export function Inspector({
  active,
  activeBlock,
  onClose,
  onUpdate,
  onUpdateBlock,
  onDelete,
}: InspectorProps) {
  if (activeBlock)
    return (
      <aside className="inspector">
        <div className="inspector-title">
          <div>
            <span className="eyebrow">BLOCK</span>
            <h2>{activeBlock.title}</h2>
          </div>
          <button className="close" onClick={onClose}>
            <X size={16} />
          </button>
        </div>
        <div className="inspector-section">
          <label>Title</label>
          <input
            value={activeBlock.title}
            onChange={(event) => onUpdateBlock({ title: event.target.value })}
          />
          <label>Color</label>
          <div className="color-input">
            <input
              type="color"
              value={activeBlock.color}
              onChange={(event) => onUpdateBlock({ color: event.target.value })}
            />
            <span>{activeBlock.color.toUpperCase()}</span>
          </div>
        </div>
        <div className="inspector-section endpoints">
          <label>Connections</label>
          <div className="endpoint">From: {activeBlock.inputs.join(', ') || 'none'}</div>
          <div className="endpoint-arrow">↓</div>
          <div className="endpoint">To: {activeBlock.outputs.join(', ') || 'none'}</div>
        </div>
      </aside>
    )
  if (!active)
    return (
      <aside className="inspector">
        <div className="empty-inspector">
          <Settings2 size={22} />
          <strong>Select a connection</strong>
          <span>Configure its appearance and behavior.</span>
        </div>
      </aside>
    )
  return (
    <aside className="inspector">
      <div className="inspector-title">
        <div>
          <span className="eyebrow">CONNECTION</span>
          <h2>{active.label}</h2>
        </div>
        <button className="close" onClick={onClose}>
          <X size={16} />
        </button>
      </div>
      <div className="inspector-section">
        <label>Label</label>
        <input value={active.label} onChange={(event) => onUpdate({ label: event.target.value })} />
        <label>Color</label>
        <div className="color-input">
          <input
            type="color"
            value={active.color}
            onChange={(event) => onUpdate({ color: event.target.value })}
          />
          <span>{active.color.toUpperCase()}</span>
        </div>
      </div>
      <div className="inspector-section">
        <label>Line style</label>
        <div className="segmented">
          <button
            className={active.style === 'solid' ? 'selected' : ''}
            onClick={() => onUpdate({ style: 'solid' })}
          >
            Solid
          </button>
          <button
            className={active.style === 'dashed' ? 'selected' : ''}
            onClick={() => onUpdate({ style: 'dashed' })}
          >
            Dashed
          </button>
        </div>
        <label>
          Stroke width <span className="value">{active.width}px</span>
        </label>
        <input
          className="range"
          type="range"
          min="1"
          max="5"
          value={active.width}
          onChange={(event) => onUpdate({ width: Number(event.target.value) })}
        />
        <div className="toggle-row">
          <span>
            <strong>Animated flow</strong>
            <small>Show data moving along line</small>
          </span>
          <button
            className={active.animated ? 'toggle on' : 'toggle'}
            onClick={() => onUpdate({ animated: !active.animated })}
          >
            <i />
          </button>
        </div>
      </div>
      <div className="inspector-section endpoints">
        <label>Endpoints</label>
        <div className="endpoint">
          <span className="endpoint-dot purple" />
          {active.from.replace(':', '  /  ')}
        </div>
        <div className="endpoint-arrow">↓</div>
        <div className="endpoint">
          <span className="endpoint-dot pink" />
          {active.to.replace(':', '  /  ')}
        </div>
      </div>
      <button className="delete" onClick={onDelete}>
        Delete connection
      </button>
    </aside>
  )
}
