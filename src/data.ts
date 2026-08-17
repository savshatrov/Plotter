import type { PlotterBlock } from './types'

export const demoBlocks: PlotterBlock[] = [
  {
    name: 'Input',
    from: [],
    to: ['Agent'],
    color: '#8b5cf6',
    connection: 'solid',
    width: 2,
    pos: { x: 90, y: 210 },
  },
  {
    name: 'Agent',
    from: ['Input'],
    to: ['Output'],
    color: '#f59e0b',
    connection: 'solid',
    width: 2,
    pos: { x: 400, y: 120 },
  },
  {
    name: 'Memory',
    from: ['Memory'],
    to: ['Output', 'Memory'],
    color: '#14b8a6',
    connection: 'dashed',
    width: 2,
    pos: { x: 400, y: 370 },
  },
  {
    name: 'Output',
    from: ['Agent', 'Memory'],
    to: [],
    color: '#ec4899',
    connection: 'solid',
    width: 2,
    pos: { x: 750, y: 210 },
  },
]
