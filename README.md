# Plotter

React and TypeScript infinite canvas with draggable blocks and configurable connections.

## Install

```bash
pnpm add @savshatrov/plotter react react-dom
```

## Usage

```tsx
import { Plotter } from '@savshatrov/plotter'
import '@savshatrov/plotter/style.css'

export function App() {
  return (
    <Plotter
      blocks={[
        {
          name: 'Input',
          from: [],
          to: ['Agent'],
          color: '#8b5cf6',
          connection: 'solid',
          width: 2,
        },
        {
          name: 'Agent',
          from: ['Input'],
          to: ['Output'],
          color: '#f59e0b',
          connection: 'solid',
          width: 2,
        },
        {
          name: 'Output',
          from: ['Agent'],
          to: [],
          color: '#ec4899',
          connection: 'dashed',
          width: 2,
        },
      ]}
      onChange={(blocks) => localStorage.setItem('plotter', JSON.stringify(blocks))}
    />
  )
}
```

`from` and `to` reference other block names. Positions are generated automatically when
`pos` is omitted. Add `pos: { x, y }` to place a block manually.

`onChange` receives the complete updated block array after dragging or changing a connection,
so it can be persisted and passed back to `Plotter` on the next render.

Use `onSelection` to receive the selected block, including its current position and generic data:

```tsx
<Plotter
  blocks={blocks}
  onSelection={(block) => {
    if (block) console.log('Selected:', block.name, block.data)
  }}
/>
```

Canvas colors can be customized without replacing the package stylesheet:

```tsx
<Plotter
  blocks={blocks}
  colors={{
    canvasBackground: '#0b1020',
    grid: '#26314d',
    blockBackground: '#111a2e',
    border: '#33466f',
    text: '#f8fafc',
    mutedText: '#93a4c7',
  }}
/>
```

Block data is generic and is preserved by Plotter:

```tsx
type AgentData = { model: string; temperature: number }

const blocks: PlotterBlock<AgentData>[] = [
  {
    name: 'Agent',
    from: [],
    to: [],
    color: '#f59e0b',
    connection: 'solid',
    width: 2,
    data: { model: 'sonnet', temperature: 0.2 },
  },
]

<Plotter<AgentData> blocks={blocks} onChange={(updated) => console.log(updated[0]?.data.model)} />
```

## Development

```bash
pnpm dev
pnpm lint
pnpm format:check
pnpm build
pnpm pack:check
```

Only the `dist` directory is included in the published package.
