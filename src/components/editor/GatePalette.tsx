import type { GateType } from '../../types/circuit.types';
import { GATE_VISUALS, PALETTE_GATE_TYPES } from '../../utils/gateVisuals';

export default function GatePalette() {
  function handleDragStart(event: React.DragEvent, gateType: GateType) {
    event.dataTransfer.setData('application/logiclink-gate-type', gateType);
    event.dataTransfer.effectAllowed = 'copy';
  }

  return (
    <aside className="w-52 shrink-0 border-r border-border px-4 py-6">
      <p className="mb-4 font-mono text-xs tracking-[0.2em] text-muted">GATES</p>

      <div className="flex flex-col gap-2">
        {PALETTE_GATE_TYPES.map((gateType) => (
          <div
            key={gateType}
            draggable
            onDragStart={(event) => handleDragStart(event, gateType)}
            className="cursor-grab select-none rounded-md border border-border bg-panel px-3 py-2.5 text-sm text-ink transition hover:border-teal active:cursor-grabbing"
          >
            {GATE_VISUALS[gateType].label}
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-muted">
        Drag a gate onto the canvas to place it.
      </p>
    </aside>
  );
}