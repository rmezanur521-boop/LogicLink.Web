import { useNavigate } from 'react-router-dom';
import type { CircuitSummary } from '../types/circuit.types';
import { formatRelativeTime } from '../utils/formatRelativeTime';

interface CircuitCardProps {
  circuit: CircuitSummary;
  onDelete: (id: string) => void;
}

export default function CircuitCard({ circuit, onDelete }: CircuitCardProps) {
  const navigate = useNavigate();

  return (
    <div className="group rounded-lg border border-border bg-panel p-5 transition hover:border-teal">
      <button
        type="button"
        onClick={() => navigate(`/circuit/${circuit.id}`)}
        className="flex h-24 w-full items-center justify-center rounded-md border border-border bg-panel2"
      >
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path
            d="M4 10h10v10h10v10h12"
            stroke="#4FB8A6"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="4" cy="10" r="2.5" fill="#C1793F" />
          <circle cx="36" cy="30" r="2.5" fill="#4FB8A6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => navigate(`/circuit/${circuit.id}`)}
        className="mt-4 block truncate text-left font-medium text-ink hover:text-teal"
      >
        {circuit.name}
      </button>
      <p className="mt-1 text-xs text-muted">
        {circuit.ownerName} &middot; Updated {formatRelativeTime(circuit.updatedAt)}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-mono text-[10px] text-muted">
          grid {circuit.gridSize}px
        </span>
        <button
          type="button"
          onClick={() => onDelete(circuit.id)}
          className="text-xs text-copper opacity-0 transition group-hover:opacity-100 hover:text-copperBright"
        >
          Move to trash
        </button>
      </div>
    </div>
  );
}