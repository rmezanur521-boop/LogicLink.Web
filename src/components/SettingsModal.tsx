import { FormEvent, useState } from 'react';
import type { CircuitDetail } from '../types/circuit.types';

export interface AppearanceSettings {
  gridStyle: 'dots' | 'lines';
  showAlignmentGuides: boolean;
  showRemoteCursors: boolean;
}

interface SettingsModalProps {
  circuit: CircuitDetail;
  appearance: AppearanceSettings;
  onAppearanceChange: (appearance: AppearanceSettings) => void;
  onClose: () => void;
  onSaveGeneral: (name: string, gridSize: number, snapToGrid: boolean, showGateLabels: boolean) => void;
  isSaving: boolean;
}

type Tab = 'general' | 'appearance' | 'shortcuts';

const GRID_SIZE_OPTIONS = [10, 20, 40];

const SHORTCUT_GROUPS = [
  {
    title: 'EDITING',
    items: [
      { label: 'Delete selected gate', keys: ['Delete'] },
      { label: 'Select gate', keys: ['Click'] },
    ],
  },
  {
    title: 'WIRING',
    items: [
      { label: 'Draw a wire', keys: ['Drag from output pin'] },
      { label: 'Delete wire', keys: ['Click wire', 'Delete'] },
    ],
  },
];

export default function SettingsModal({
  circuit,
  appearance,
  onAppearanceChange,
  onClose,
  onSaveGeneral,
  isSaving,
}: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('general');
  const [name, setName] = useState(circuit.name);
  const [gridSize, setGridSize] = useState(circuit.gridSize);
  const [snapToGrid, setSnapToGrid] = useState(circuit.snapToGrid);
  const [showGateLabels, setShowGateLabels] = useState(circuit.showGateLabels);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSaveGeneral(name.trim(), gridSize, snapToGrid, showGateLabels);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-panel">
        <div className="w-44 shrink-0 border-r border-border px-3 py-6">
          <p className="mb-4 px-2 text-lg font-semibold text-ink">Settings</p>
          {(
            [
              ['general', 'General'],
              ['appearance', 'Appearance'],
              ['shortcuts', 'Shortcuts'],
            ] as [Tab, string][]
          ).map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`mb-1 block w-full rounded-md px-3 py-2 text-left text-sm ${
                activeTab === tab ? 'bg-panel2 text-ink border-l-2 border-copper' : 'text-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
          {activeTab === 'general' && (
            <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
              <h2 className="text-lg font-semibold text-ink">General</h2>
              <p className="text-sm text-muted">Name, grid size and snapping</p>

              <label htmlFor="settings-name" className="mt-6 text-xs text-muted">
                Circuit name
              </label>
              <input
                id="settings-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1 rounded-md border border-borderLight bg-panel2 px-3 py-2 text-sm text-ink outline-none focus:border-teal"
              />

              <p className="mt-5 text-xs text-muted">Grid spacing</p>
              <div className="mt-2 grid grid-cols-3 gap-3">
                {GRID_SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setGridSize(size)}
                    className={`rounded-md border py-2 text-sm font-medium ${
                      gridSize === size
                        ? 'border-teal bg-teal text-[#0D1512]'
                        : 'border-borderLight text-muted hover:text-ink'
                    }`}
                  >
                    {size} px
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-sm text-ink">Snap to grid</p>
                <input
                  type="checkbox"
                  checked={snapToGrid}
                  onChange={(event) => setSnapToGrid(event.target.checked)}
                  className="h-5 w-5 accent-orange-500"
                />
              </div>

              <div className="mt-3 flex items-center justify-between">
                <p className="text-sm text-ink">Show gate labels</p>
                <input
                  type="checkbox"
                  checked={showGateLabels}
                  onChange={(event) => setShowGateLabels(event.target.checked)}
                  className="h-5 w-5 accent-orange-500"
                />
              </div>

              <div className="mt-auto flex justify-end gap-3 border-t border-border pt-5">
                <button type="button" onClick={onClose} className="rounded-md border border-borderLight px-4 py-2 text-sm text-muted">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-md bg-copper px-5 py-2 text-sm font-semibold text-[#12201A] hover:bg-copperBright disabled:opacity-60"
                >
                  {isSaving ? 'Saving...' : 'Save changes'}
                </button>
              </div>
            </form>
          )}

          {activeTab === 'appearance' && (
            <div className="flex flex-1 flex-col">
              <h2 className="text-lg font-semibold text-ink">Appearance</h2>
              <p className="text-sm text-muted">
                Session-only preferences — these don&apos;t save to the server.
              </p>

              <p className="mt-6 text-xs text-muted">Grid style</p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {(['dots', 'lines'] as const).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => onAppearanceChange({ ...appearance, gridStyle: style })}
                    className={`rounded-md border py-3 text-sm capitalize ${
                      appearance.gridStyle === style
                        ? 'border-teal text-teal'
                        : 'border-borderLight text-muted hover:text-ink'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-ink">Show alignment guides</p>
                  <p className="text-xs text-muted">Highlight when a gate lines up with others</p>
                </div>
                <input
                  type="checkbox"
                  checked={appearance.showAlignmentGuides}
                  onChange={(event) =>
                    onAppearanceChange({ ...appearance, showAlignmentGuides: event.target.checked })
                  }
                  className="h-5 w-5 accent-orange-500"
                />
              </div>

              <div className="mt-3 flex items-center justify-between">
                <p className="text-sm text-ink">Show remote cursors</p>
                <input
                  type="checkbox"
                  checked={appearance.showRemoteCursors}
                  onChange={(event) =>
                    onAppearanceChange({ ...appearance, showRemoteCursors: event.target.checked })
                  }
                  className="h-5 w-5 accent-orange-500"
                />
              </div>

              <div className="mt-auto flex justify-end border-t border-border pt-5">
                <button type="button" onClick={onClose} className="rounded-md bg-copper px-5 py-2 text-sm font-semibold text-[#12201A]">
                  Close
                </button>
              </div>
            </div>
          )}

          {activeTab === 'shortcuts' && (
            <div className="flex flex-1 flex-col">
              <h2 className="text-lg font-semibold text-ink">Keyboard shortcuts</h2>
              <p className="text-sm text-muted">Reference only — not editable</p>

              {SHORTCUT_GROUPS.map((group) => (
                <div key={group.title} className="mt-5">
                  <p className="font-mono text-xs tracking-[0.15em] text-muted">{group.title}</p>
                  {group.items.map((item) => (
                    <div key={item.label} className="mt-3 flex items-center justify-between">
                      <p className="text-sm text-ink">{item.label}</p>
                      <div className="flex gap-2">
                        {item.keys.map((key) => (
                          <span key={key} className="rounded border border-borderLight px-2 py-1 text-xs text-muted">
                            {key}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              <div className="mt-auto flex justify-end border-t border-border pt-5">
                <button type="button" onClick={onClose} className="rounded-md bg-copper px-5 py-2 text-sm font-semibold text-[#12201A]">
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}