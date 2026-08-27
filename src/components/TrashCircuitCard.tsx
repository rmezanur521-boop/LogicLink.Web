import type { CircuitSummary } from '../types/circuit.types';
import { formatRelativeTime } from '../utils/formatRelativeTime';

interface TrashCircuitCardProps {
  circuit: CircuitSummary;
  onRestore: (id: string) => void;
  onDeleteForever: (id: string) => void;
}

export default function TrashCircuitCard({
  circuit,
  onRestore,
  onDeleteForever,
}: TrashCircuitCardProps) {
  return (
    <div className="rounded-lg border border-border bg-panel p-5">
      <div className="flex h-24 items-center justify-center rounded-md border border-border bg-panel2 opacity-60">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M4 10h10v10h10v10h12" stroke="#7C8D83" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <p className="mt-4 truncate font-medium text-muted">{circuit.name}</p>
      <p className="mt-1 text-xs text-muted">
        Updated {formatRelativeTime(circuit.updatedAt)}
      </p>

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => onRestore(circuit.id)}
          className="flex-1 rounded-md border border-teal py-2 text-sm font-medium text-teal hover:bg-teal/10"
        >
          Restore
        </button>
        <button
          type="button"
          onClick={() => onDeleteForever(circuit.id)}
          className="flex-1 rounded-md border border-copper py-2 text-sm font-medium text-copperBright hover:bg-copper/10"
        >
          Delete forever
        </button>
      </div>
    </div>
  );
}