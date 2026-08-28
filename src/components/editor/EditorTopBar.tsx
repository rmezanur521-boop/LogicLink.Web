import { useNavigate } from 'react-router-dom';
import type { Participant } from '../../types/signalr.types';

type EditorTab = 'editor' | 'simulate' | 'truthtable';

interface EditorTopBarProps {
  circuitName: string;
  participants: Participant[];
  selfConnectionId: string | null;
  isConnected: boolean;
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  onOpenSettings: () => void;
}

export default function EditorTopBar({
  circuitName,
  participants,
  selfConnectionId,
  isConnected,
  activeTab,
  onTabChange,
  onOpenSettings,
}: EditorTopBarProps) {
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
        <button
          type="button"
          onClick={() => onTabChange('editor')}
          className={`px-4 py-1.5 text-sm ${activeTab === 'editor' ? 'bg-panel2 text-ink' : 'text-muted'}`}
        >
          Editor
        </button>
        <button
          type="button"
          onClick={() => onTabChange('simulate')}
          className={`px-4 py-1.5 text-sm ${activeTab === 'simulate' ? 'bg-panel2 text-ink' : 'text-muted'}`}
        >
          Simulate
        </button>
        <button
          type="button"
          onClick={() => onTabChange('truthtable')}
          className={`px-4 py-1.5 text-sm ${activeTab === 'truthtable' ? 'bg-panel2 text-ink' : 'text-muted'}`}
        >
          Truth table
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-teal' : 'bg-copper'}`} />
          <span className="text-xs text-muted">{isConnected ? 'Live' : 'Connecting...'}</span>
        </div>

        <div className="flex -space-x-2">
          {participants.map((participant) => (
            <div
              key={participant.connectionId}
              title={
                participant.connectionId === selfConnectionId
                  ? `${participant.displayName} (You)`
                  : participant.displayName
              }
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-panel text-xs font-semibold text-[#12201A]"
              style={{ backgroundColor: participant.color }}
            >
              {participant.displayName.charAt(0).toUpperCase()}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          className="rounded-md border border-borderLight px-3 py-1.5 text-sm text-ink hover:border-teal"
        >
          ⚙ Settings
        </button>
      </div>
    </header>
  );
}