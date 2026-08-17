import { Focus, RotateCw } from 'lucide-react'
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  WheelEvent as ReactWheelEvent,
} from 'react'
import type { Block, Connection, Point, Tool } from '../types'

type CanvasProps = {
  blocks: Block[]
  connections: Connection[]
  points: Record<string, Point>
  selected: string
  selectedBlock: string
  tool: Tool
  zoom: number
  pan: Point
  onSelectConnection: (id: string) => void
  onSelectBlock: (id: string) => void
  onBlockPointerDown: (event: ReactPointerEvent, block: Block) => void
  onCanvasPointerDown: (event: ReactPointerEvent) => void
  onPointerMove: (event: ReactPointerEvent) => void
  onPointerUp: () => void
  onWheel: (event: ReactWheelEvent<HTMLDivElement>) => void
  onZoomChange: (zoom: number) => void
  onFit: (viewport: { width: number; height: number }) => void
}

export function Canvas({
  blocks,
  connections,
  points,
  selected,
  selectedBlock,
  tool,
  zoom,
  pan,
  onSelectConnection,
  onSelectBlock,
  onBlockPointerDown,
  onCanvasPointerDown,
  onPointerMove,
  onPointerUp,
  onWheel,
  onZoomChange,
  onFit,
}: CanvasProps) {
  return (
    <div
      className="canvas"
      onPointerDown={(event) => {
        if (tool === 'hand') onCanvasPointerDown(event)
      }}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onWheel={onWheel}
      style={
        {
          '--zoom': `${zoom / 100}`,
          '--pan-x': `${pan.x}px`,
          '--pan-y': `${pan.y}px`,
        } as CSSProperties
      }
    >
      <svg className="connections" viewBox="0 0 1100 650" preserveAspectRatio="none">
        <defs>
          {connections.map((connection) => (
            <marker
              key={connection.id}
              id={`arrow-${connection.id}`}
              markerWidth={selected === connection.id ? 4 : 7}
              markerHeight={selected === connection.id ? 4 : 7}
              refX="6"
              refY="3.5"
              orient="auto"
              markerUnits="userSpaceOnUse"
            >
              <path d="M 0 0 L 7 3.5 L 0 7 z" fill={connection.color} />
            </marker>
          ))}
        </defs>
        {connections.map((connection) => {
          const from = points[connection.from]
          const to = points[connection.to]
          if (!from || !to) return null
          const sourceBlock = connection.from.split(':')[0]
          const targetBlock = connection.to.split(':')[0]
          const isSelfConnection = sourceBlock === targetBlock
          if (isSelfConnection) return null
          const distance = Math.max(80, Math.abs(to.x - from.x) * 0.45)
          const path = `M ${from.x} ${from.y} C ${from.x + distance} ${from.y}, ${to.x - distance} ${to.y}, ${to.x} ${to.y}`
          return (
            <g
              key={connection.id}
              onClick={(event) => {
                event.stopPropagation()
                onSelectConnection(connection.id)
              }}
              className={selected === connection.id ? 'connection selected' : 'connection'}
            >
              <path
                d={path}
                fill="none"
                stroke={connection.color}
                strokeWidth={connection.width}
                strokeDasharray={connection.style === 'dashed' ? '7 6' : undefined}
                markerEnd={`url(#arrow-${connection.id})`}
              />
              <circle cx={from.x} cy={from.y} r="4" fill={connection.color} />
              <circle cx={to.x} cy={to.y} r="4" fill={connection.color} />
            </g>
          )
        })}
      </svg>
      <div className="canvas-content">
        {blocks.map((block) => (
          <article
            key={block.id}
            className={selectedBlock === block.id ? 'node selected' : 'node'}
            style={{ left: block.x, top: block.y }}
            onPointerDown={(event) => {
              event.stopPropagation()
              if (tool === 'select') {
                onSelectBlock(block.id)
                onBlockPointerDown(event, block)
              }
            }}
            onPointerMove={(event) => {
              event.stopPropagation()
              if (tool === 'select') onPointerMove(event)
            }}
            onPointerUp={(event) => {
              event.stopPropagation()
              onPointerUp()
            }}
          >
            <div className="node-head">
              <span className="node-icon" style={{ background: block.color }}>
                {block.icon}
              </span>
              <div>
                <strong>{block.title}</strong>
                <small>{block.subtitle}</small>
              </div>
              {connections
                .filter(
                  (connection) =>
                    connection.from.split(':')[0] === block.id &&
                    connection.to.split(':')[0] === block.id,
                )
                .map((connection) => (
                  <SelfLoopIcon
                    key={connection.id}
                    connection={connection}
                    selected={selected === connection.id}
                    onSelect={onSelectConnection}
                  />
                ))}
            </div>
            <div className="port-list">
              {block.inputs.map((port) => (
                <div className="port-row" key={port}>
                  <i className="port input" style={{ borderColor: block.color }} />
                  <span>{port}</span>
                </div>
              ))}
              {block.outputs.map((port) => (
                <div className="port-row output-row" key={port}>
                  <span>{port}</span>
                  <i className="port output" style={{ background: block.color }} />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="canvas-controls" onPointerDown={(event) => event.stopPropagation()}>
        <button
          onClick={(event) => {
            const canvas = event.currentTarget.closest('.canvas')
            onFit({ width: canvas?.clientWidth ?? 1100, height: canvas?.clientHeight ?? 650 })
          }}
          aria-label="Fit composition"
        >
          <Focus size={14} />
        </button>
        <button onClick={() => onZoomChange(Math.max(25, zoom - 10))} aria-label="Zoom out">
          −
        </button>
        <span>{Math.round(zoom)}%</span>
        <button onClick={() => onZoomChange(Math.min(200, zoom + 10))} aria-label="Zoom in">
          +
        </button>
      </div>
    </div>
  )
}

function SelfLoopIcon({
  connection,
  selected,
  onSelect,
}: {
  connection: Connection
  selected: boolean
  onSelect: (id: string) => void
}) {
  return (
    <button
      className={selected ? 'self-loop-icon selected' : 'self-loop-icon'}
      style={{ color: connection.color }}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(connection.id)
      }}
      aria-label={`Select ${connection.label} self-connection`}
    >
      <RotateCw size={selected ? 11 : 13} strokeWidth={selected ? 1.5 : 2} />
    </button>
  )
}
