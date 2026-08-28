import type { GateValue } from '../../types/circuit.types';

interface OutputsPanelProps {
  outputs: GateValue[];
  errorMessage: string;
}

export default function OutputsPanel({ outputs, errorMessage }: OutputsPanelProps) {
  return (
    <aside className="w-80 shrink-0 overflow-y-auto border-l border-border px-8 py-8">
      <p className="font-mono text-xs tracking-[0.2em] text-muted">OUTPUTS</p>
      <p className="mt-1 text-sm text-muted">Result after last run</p>

      {errorMessage && (
        <p className="mt-4 rounded-md border border-copper bg-copper/10 px-3 py-2 text-sm text-copperBright">
          {errorMessage}
        </p>
      )}

      {!errorMessage && outputs.length === 0 && (
        <p className="mt-6 text-sm text-muted">Run the simulation to see output values.</p>
      )}

      <div className="mt-6 flex flex-col gap-3">
        {outputs.map((output) => (
          <div key={output.gateId} className="rounded-lg border border-borderLight bg-panel2 px-4 py-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-ink">{output.label}</p>
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold text-[#0D1512] ${
                  output.value ? 'bg-teal' : 'bg-borderLight'
                }`}
              >
                {output.value ? '1' : '0'}
              </div>
            </div>
            <p className={`mt-1 font-mono text-[10px] ${output.value ? 'text-teal' : 'text-muted'}`}>
              {output.value ? 'HIGH' : 'LOW'}
            </p>
          </div>
        ))}
      </div>

      {!errorMessage && outputs.length > 0 && (
        <div className="mt-6 flex items-center gap-2 border-t border-border pt-4">
          <span className="h-2 w-2 rounded-full bg-teal" />
          <p className="text-xs text-muted">Simulation completed successfully</p>
        </div>
      )}
    </aside>
  );
}