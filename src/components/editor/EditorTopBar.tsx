import { useNavigate } from 'react-router-dom';

interface EditorTopBarProps {
  circuitName: string;
  onOpenSettings: () => void;
}

export default function EditorTopBar({ circuitName, onOpenSettings }: EditorTopBarProps) {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-3">
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => navigate('/dashboard')} className="text-sm text-muted hover:text-ink">
          &larr; Dashboard
        </button>
        <span className="text-border">|</span>
        <p className="font-medium text-ink">{circuitName}</p>
      </div>

      <div className="flex overflow-hidden rounded-md border border-borderLight">
        <button type="button" className="bg-panel2 px-4 py-1.5 text-sm text-ink">
          Editor
        </button>
        <button type="button" disabled className="px-4 py-1.5 text-sm text-muted opacity-50">
          Simulate
        </button>
        <button type="button" disabled className="px-4 py-1.5 text-sm text-muted opacity-50">
          Truth table
        </button>
      </div>

      <button
        type="button"
        onClick={onOpenSettings}
        className="rounded-md border border-borderLight px-3 py-1.5 text-sm text-ink hover:border-teal"
      >
        ⚙ Settings
      </button>
    </header>
  );
}