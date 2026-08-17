export type Position = { x: number; y: number }
export type ConnectionType = 'solid' | 'dashed'
export type PlotterColors = {
  canvasBackground: string
  grid: string
  blockBackground: string
  border: string
  text: string
  mutedText: string
}

/** Public input accepted by the Plotter component. from/to contain block names. */
export type PlotterBlock<TData = unknown> = {
  name: string
  from: string[]
  to: string[]
  color: string
  connection: ConnectionType
  width: number
  data?: TData
  pos?: Position
}

export type Block = {
  id: string
  title: string
  subtitle: string
  icon: string
  x: number
  y: number
  color: string
  inputs: string[]
  outputs: string[]
  data: unknown
}

export type Connection = {
  id: string
  from: string
  to: string
  label: string
  color: string
  style: ConnectionType
  width: number
  animated: boolean
}

export type Point = { x: number; y: number }
export type Tool = 'select' | 'hand'
export type DragState = {
  id?: string
  startX: number
  startY: number
  blockX?: number
  blockY?: number
  panX?: number
  panY?: number
}
