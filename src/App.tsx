import { useState } from 'react'
import { Plus, RotateCcw, Save, Trash2 } from 'lucide-react'
import { Plotter } from './index'
import { demoBlocks } from './data'
import type { PlotterBlock } from './types'

const blankBlock = (index: number): PlotterBlock => ({
  name: `Block ${index}`,
  from: [],
  to: [],
  color: '#64748b',
  connection: 'solid',
  width: 2,
})

export default function App() {
  const [blocks, setBlocks] = useState(demoBlocks)
  const [savedBlocks, setSavedBlocks] = useState(demoBlocks)
  const [selected, setSelected] = useState(0)
  const active = blocks[selected]

  const updateBlock = (patch: Partial<PlotterBlock>) =>
    setBlocks((items) =>
      items.map((block, index) => (index === selected ? { ...block, ...patch } : block)),
    )
  const updateList = (key: 'from' | 'to', value: string) =>
    updateBlock({
      [key]: value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    })
  const addBlock = () => {
    setBlocks((items) => [...items, blankBlock(items.length + 1)])
    setSelected(blocks.length)
  }
  const removeBlock = () => {
    if (blocks.length <= 1) return
    setBlocks((items) => items.filter((_, index) => index !== selected))
    setSelected(Math.max(0, selected - 1))
  }
  const reset = () => {
    setBlocks(demoBlocks)
    setSavedBlocks(demoBlocks)
    setSelected(0)
  }

  return (
    <main className="playground">
      <header className="playground-header">
        <div>
          <span className="playground-kicker">PLOTTER PLAYGROUND</span>
          <h1>Infinite flow canvas</h1>
        </div>
        <div className="playground-actions">
          <button className="playground-button" onClick={reset}>
            <RotateCcw size={14} /> Reset
          </button>
          <button className="playground-button primary" onClick={() => setSavedBlocks(blocks)}>
            <Save size={14} /> Save state
          </button>
        </div>
      </header>
      <div className="playground-body">
        <aside className="playground-sidebar">
          <div className="panel-heading">
            <div>
              <span className="panel-label">BLOCKS</span>
              <strong>{blocks.length} nodes</strong>
            </div>
            <button className="add-button" onClick={addBlock}>
              <Plus size={15} />
            </button>
          </div>
          <div className="block-list">
            {blocks.map((block, index) => (
              <button
                className={selected === index ? 'block-list-item active' : 'block-list-item'}
                key={`${block.name}-${index}`}
                onClick={() => setSelected(index)}
              >
                <span className="block-swatch" style={{ background: block.color }} />
                <span>{block.name}</span>
                <small>{block.to.length} out</small>
              </button>
            ))}
          </div>
          {active && (
            <div className="editor">
              <div className="panel-label">EDIT BLOCK</div>
              <label>
                Name
                <input
                  value={active.name}
                  onChange={(event) => updateBlock({ name: event.target.value })}
                />
              </label>
              <label>
                From
                <input
                  value={active.from.join(', ')}
                  placeholder="Input, Memory"
                  onChange={(event) => updateList('from', event.target.value)}
                />
              </label>
              <label>
                To
                <input
                  value={active.to.join(', ')}
                  placeholder="Agent, Output"
                  onChange={(event) => updateList('to', event.target.value)}
                />
              </label>
              <div className="field-row">
                <label>
                  Color
                  <input
                    className="color-picker"
                    type="color"
                    value={active.color}
                    onChange={(event) => updateBlock({ color: event.target.value })}
                  />
                </label>
                <label>
                  Width
                  <select
                    value={active.width}
                    onChange={(event) => updateBlock({ width: Number(event.target.value) })}
                  >
                    <option value="1">1 px</option>
                    <option value="2">2 px</option>
                    <option value="3">3 px</option>
                    <option value="4">4 px</option>
                  </select>
                </label>
              </div>
              <label>
                Connection
                <select
                  value={active.connection}
                  onChange={(event) =>
                    updateBlock({ connection: event.target.value as PlotterBlock['connection'] })
                  }
                >
                  <option value="solid">Solid</option>
                  <option value="dashed">Dashed</option>
                </select>
              </label>
              <button className="delete-block" onClick={removeBlock}>
                <Trash2 size={13} /> Remove block
              </button>
            </div>
          )}
          <div className="saved-state">
            <div>
              <span className="panel-label">SAVED STATE</span>
              <span className="save-dot" />
            </div>
            <code>{JSON.stringify(savedBlocks, null, 2)}</code>
          </div>
        </aside>
        <section className="playground-canvas">
          <Plotter blocks={blocks} onChange={setSavedBlocks} />
        </section>
      </div>
    </main>
  )
}
