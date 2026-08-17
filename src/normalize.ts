import type { Block, Connection, PlotterBlock, Position } from './types'

export function normalizeBlocks(input: PlotterBlock[]): {
  blocks: Block[]
  connections: Connection[]
} {
  const positions = autoLayout(input)
  const blocks = input.map((item, index) => ({
    id: item.name,
    title: item.name,
    subtitle: 'Plotter block',
    icon: item.name.slice(0, 1).toUpperCase(),
    x: item.pos?.x ?? positions[index]?.x ?? 80,
    y: item.pos?.y ?? positions[index]?.y ?? 100,
    color: item.color,
    inputs: item.from,
    outputs: item.to,
    data: item.data,
  }))
  const blockNames = new Set(input.map((item) => item.name))
  const edges = new Map<string, { source: PlotterBlock; target: PlotterBlock }>()
  input.forEach((source) => {
    source.to.forEach((targetName) => {
      const target = input.find((item) => item.name === targetName)
      if (target && blockNames.has(source.name))
        edges.set(`${source.name}->${target.name}`, { source, target })
    })
  })
  input.forEach((target) => {
    target.from.forEach((sourceName) => {
      const source = input.find((item) => item.name === sourceName)
      if (source && blockNames.has(target.name))
        edges.set(`${source.name}->${target.name}`, { source, target })
    })
  })
  const connections = [...edges.values()].map(({ source, target }, index) => ({
    id: `connection-${index}`,
    from: `${source.name}:out:${target.name}`,
    to: `${target.name}:in:${source.name}`,
    label: `${source.name} → ${target.name}`,
    color: source.color,
    style: source.connection,
    width: source.width,
    animated: false,
  }))
  return { blocks, connections }
}

function autoLayout(blocks: PlotterBlock[]): Position[] {
  const columns = Math.max(1, Math.ceil(Math.sqrt(blocks.length)))
  return blocks.map((_, index) => ({
    x: 90 + (index % columns) * 310,
    y: 120 + Math.floor(index / columns) * 190,
  }))
}
