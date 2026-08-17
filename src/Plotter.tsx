import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react'
import { Canvas } from './components/Canvas'
import { normalizeBlocks } from './normalize'
import type { Block, Connection, DragState, PlotterBlock, PlotterColors, Point } from './types'

export type PlotterProps<TData = unknown> = {
  blocks: PlotterBlock<TData>[]
  colors?: Partial<PlotterColors>
  onSelection?: (block: PlotterBlock<TData> | undefined) => void
  onChange?: (blocks: PlotterBlock<TData>[]) => void
}

export function Plotter<TData = unknown>({
  blocks: input,
  colors,
  onSelection,
  onChange,
}: PlotterProps<TData>) {
  const normalized = useMemo(() => normalizeBlocks(input), [input])
  return (
    <PlotterInstance<TData>
      key={JSON.stringify(input)}
      initial={normalized}
      colors={colors}
      onSelection={onSelection}
      onChange={onChange}
    />
  )
}

function PlotterInstance<TData>({
  initial,
  colors,
  onSelection,
  onChange,
}: {
  initial: ReturnType<typeof normalizeBlocks>
  colors: Partial<PlotterColors> | undefined
  onSelection: ((block: PlotterBlock<TData> | undefined) => void) | undefined
  onChange: ((blocks: PlotterBlock<TData>[]) => void) | undefined
}) {
  const [blocks, setBlocks] = useState(initial.blocks)
  const [connections] = useState(initial.connections)
  const [selected, setSelected] = useState(initial.connections[0]?.id ?? '')
  const [selectedBlock, setSelectedBlock] = useState('')
  const [zoom, setZoom] = useState(100)
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 })
  const drag = useRef<DragState>({ startX: 0, startY: 0 })
  const points = useMemo(() => getConnectionPoints(blocks), [blocks])

  useEffect(() => {
    onChange?.(serializeBlocks(blocks, connections))
  }, [blocks, connections, onChange])

  const startDrag = (event: ReactPointerEvent, block?: Block) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      ...(block ? { id: block.id, blockX: block.x, blockY: block.y } : {}),
      startX: event.clientX,
      startY: event.clientY,
    }
  }
  const moveDrag = (event: ReactPointerEvent) => {
    const current = drag.current
    if (!current.id) return
    setBlocks((items) =>
      items.map((item) =>
        item.id === current.id
          ? {
              ...item,
              x: (current.blockX ?? item.x) + event.clientX - current.startX,
              y: (current.blockY ?? item.y) + event.clientY - current.startY,
            }
          : item,
      ),
    )
  }
  const stopDrag = () => {
    drag.current = { startX: 0, startY: 0 }
  }
  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (event.ctrlKey || event.metaKey) {
      setZoom((value) => Math.max(25, Math.min(200, value * Math.exp(-event.deltaY * 0.01))))
      return
    }
    setPan((value) => ({ x: value.x - event.deltaX, y: value.y - event.deltaY }))
  }
  const fitComposition = ({ width, height }: { width: number; height: number }) => {
    const padding = 100
    const minX = Math.min(...blocks.map((block) => block.x))
    const minY = Math.min(...blocks.map((block) => block.y))
    const maxX = Math.max(...blocks.map((block) => block.x + 205))
    const maxY = Math.max(...blocks.map((block) => block.y + 145))
    const scale = Math.max(
      0.25,
      Math.min(
        1.5,
        Math.min((width - padding) / (maxX - minX), (height - padding) / (maxY - minY)),
      ),
    )
    setZoom(scale * 100)
    setPan({
      x: (width - (maxX - minX) * scale) / 2 - minX * scale,
      y: (height - (maxY - minY) * scale) / 2 - minY * scale,
    })
  }

  return (
    <div className="plotter-canvas-shell" style={getColorVariables(colors)}>
      <Canvas
        blocks={blocks}
        connections={connections}
        points={points}
        selected={selected}
        selectedBlock={selectedBlock}
        tool="select"
        zoom={zoom}
        pan={pan}
        onSelectConnection={(id) => {
          setSelected(id)
          setSelectedBlock('')
          onSelection?.(undefined)
        }}
        onSelectBlock={(id) => {
          setSelectedBlock(id)
          setSelected('')
          const block = blocks.find((item) => item.id === id)
          if (block) onSelection?.(serializeBlocks<TData>([block], connections)[0])
        }}
        onBlockPointerDown={startDrag}
        onCanvasPointerDown={() => undefined}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onWheel={handleWheel}
        onZoomChange={setZoom}
        onFit={fitComposition}
      />
    </div>
  )
}

function getColorVariables(colors: Partial<PlotterColors> | undefined): CSSProperties {
  return {
    '--plotter-canvas-background': colors?.canvasBackground ?? '#15161a',
    '--plotter-grid': colors?.grid ?? '#3b3d45',
    '--plotter-block-background': colors?.blockBackground ?? '#1d1f25',
    '--plotter-border': colors?.border ?? '#373942',
    '--plotter-text': colors?.text ?? '#e8e9ed',
    '--plotter-muted-text': colors?.mutedText ?? '#80838e',
  } as CSSProperties
}

function getConnectionPoints(blocks: Block[]) {
  const points: Record<string, Point> = {}
  blocks.forEach((block) => {
    block.inputs.forEach((port, index) => {
      points[`${block.id}:in:${port}`] = { x: block.x, y: block.y + 72 + index * 24 }
    })
    block.outputs.forEach((port, index) => {
      points[`${block.id}:out:${port}`] = { x: block.x + 205, y: block.y + 72 + index * 24 }
    })
  })
  return points
}

function serializeBlocks<TData>(blocks: Block[], connections: Connection[]): PlotterBlock<TData>[] {
  return blocks.map((block) => {
    const connection = connections.find((item) => item.from.startsWith(`${block.id}:out:`))
    return {
      name: block.title,
      from: block.inputs,
      to: block.outputs,
      color: connection?.color ?? block.color,
      connection: connection?.style ?? 'solid',
      width: connection?.width ?? 2,
      pos: { x: block.x, y: block.y },
      ...(block.data === undefined ? {} : { data: block.data as TData }),
    }
  })
}
