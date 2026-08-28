import type { Gate } from '../../types/circuit.types';

interface InputsPanelProps {
  inputGates: Gate[];
  overrides: Record<string, boolean>;
  autoRun: boolean;
  isRunning: boolean;
  onToggle: (gateId: string) => void;
  onAutoRunChange: (value: boolean) => void;
  onRun: () => void;
}

export default function InputsPanel({
  inputGates,
  overrides,
  autoRun,
  isRunning,
  onToggle,
  onAutoRunChange,
  onRun,
}: InputsPanelProps) {
  return (
    <aside className="w-80 shrink-0 overflow-y-auto border-r border-border px-8 py-8">
      <p className="font-mono text-xs tracking-[0.2em] text-muted">INPUTS</p>
      <p className="mt-1 text-sm text-muted">Toggle values and run the circuit</p>

      <div className="mt-6 flex flex-col gap-3">
        {inputGates.length === 0 && (
          <p className="text-sm text-muted">Add an Input gate on the Editor tab first.</p>
        )}

        {inputGates.map((gate) => {
          const value = overrides[gate.id] ?? false;
          return (
            <div
              key={gate.id}
              className="flex items-center justify-between rounded-lg border border-borderLight bg-panel2 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-copper font-mono text-xs font-bold text-[#12201A]">
                  {gate.label.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm text-ink">{gate.label}</p>
                  <p className="font-mono text-[10px] text-muted">{value ? 'HIGH' : 'LOW'}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggle(gate.id)}
                className={`relative h-5 w-10 rounded-full transition ${value ? 'bg-copper' : 'bg-borderLight'}`}
              >
                <span
                  className={`absolute top-0.5 h-4 w-4 rounded-full bg-ink transition ${
                    value ? 'left-5' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onRun}
        disabled={isRunning || inputGates.length === 0}
        className="mt-6 w-full rounded-md bg-teal py-3 font-mono text-sm font-bold text-[#0D1512] hover:bg-teal/90 disabled:opacity-60"
      >
        {isRunning ? 'Running...' : '▶ Run simulation'}
      </button>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-sm text-ink">Auto-run on change</p>
        <button
          type="button"
          onClick={() => onAutoRunChange(!autoRun)}
          className={`relative h-5 w-9 rounded-full transition ${autoRun ? 'bg-copper' : 'bg-borderLight'}`}
        >
          <span
            className={`absolute top-0.5 h-4 w-4 rounded-full bg-ink transition ${
              autoRun ? 'left-4' : 'left-0.5'
            }`}
          />
        </button>
      </div>
    </aside>
  );
}