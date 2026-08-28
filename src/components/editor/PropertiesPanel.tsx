import type { Gate } from '../../types/circuit.types';

interface PropertiesPanelProps {
  gate: Gate;
  onLabelChange: (gateId: string, label: string) => void;
  onToggleInputValue: (gateId: string) => void;
  onDelete: (gateId: string) => void;
}

export default function PropertiesPanel({
  gate,
  onLabelChange,
  onToggleInputValue,
  onDelete,
}: PropertiesPanelProps) {
  return (
    <aside className="w-64 shrink-0 border-l border-border px-5 py-6">
      <p className="font-mono text-xs tracking-[0.2em] text-muted">PROPERTIES</p>

      <p className="mt-4 text-xs text-muted">Gate type</p>
      <p className="text-sm text-ink">{gate.type}</p>

      <label htmlFor="gate-label" className="mt-4 block text-xs text-muted">
        Label
      </label>
      <input
        id="gate-label"
        type="text"
        value={gate.label}
        onChange={(event) => onLabelChange(gate.id, event.target.value)}
        className="mt-1 w-full rounded-md border border-borderLight bg-panel2 px-3 py-2 text-sm text-ink outline-none focus:border-teal"
      />

      {gate.type === 'Input' && (
        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs text-muted">Value</p>
          <button
            type="button"
            onClick={() => onToggleInputValue(gate.id)}
            className={`rounded-full px-4 py-1 text-xs font-semibold ${
              gate.inputValue ? 'bg-teal text-[#0D1512]' : 'bg-panel2 text-muted'
            }`}
          >
            {gate.inputValue ? 'ON (1)' : 'OFF (0)'}
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => onDelete(gate.id)}
        className="mt-8 w-full rounded-md border border-copper py-2 text-sm text-copperBright hover:bg-copper/10"
      >
        Delete gate
      </button>
    </aside>
  );
}