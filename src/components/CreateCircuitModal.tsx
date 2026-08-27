import { FormEvent, useState } from 'react';

interface CreateCircuitModalProps {
  onClose: () => void;
  onCreate: (name: string, gridSize: number) => void;
  isSubmitting: boolean;
}

const GRID_SIZE_OPTIONS = [10, 20, 40];

export default function CreateCircuitModal({
  onClose,
  onCreate,
  isSubmitting,
}: CreateCircuitModalProps) {
  const [name, setName] = useState('');
  const [gridSize, setGridSize] = useState(20);
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Please enter a circuit name.');
      return;
    }

    onCreate(trimmedName, gridSize);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-panel p-7">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-copper text-copper">
            +
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ink">Create new circuit</h2>
            <p className="text-sm text-muted">Set a name and starting grid size</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <label htmlFor="circuit-name" className="text-xs text-muted">
            Circuit name
          </label>
          <input
            id="circuit-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError('');
            }}
            placeholder="e.g. Full Adder, Traffic Light..."
            className="mt-2 block w-full rounded-md border border-borderLight bg-panel2 px-4 py-2.5 text-ink outline-none focus:border-teal"
          />
          {error && <p className="mt-2 text-sm text-copperBright">{error}</p>}

          <p className="mt-5 text-xs text-muted">Starting grid size</p>
          <div className="mt-2 grid grid-cols-3 gap-3">
            {GRID_SIZE_OPTIONS.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setGridSize(size)}
                className={`rounded-md border py-2 text-sm font-medium transition ${
                  gridSize === size
                    ? 'border-teal bg-teal text-[#0D1512]'
                    : 'border-borderLight text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {size} px
              </button>
            ))}
          </div>

          <p className="mt-6 border-t border-border pt-4 text-xs text-muted">
            You&apos;ll be able to invite teammates once the circuit is created —
            just share the link.
          </p>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-borderLight px-4 py-2 text-sm text-muted hover:text-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-copper px-5 py-2 text-sm font-semibold text-[#12201A] transition hover:bg-copperBright disabled:opacity-60"
            >
              {isSubmitting ? 'Creating...' : 'Create & open'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}