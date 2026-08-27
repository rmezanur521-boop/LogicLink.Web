import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TrashCircuitCard from '../components/TrashCircuitCard';
import { circuitsApi } from '../services/api';
import type { CircuitSummary } from '../types/circuit.types';
import { getUserName } from '../utils/storage';

export default function TrashPage() {
  const navigate = useNavigate();
  const userName = getUserName();

  const [trashedCircuits, setTrashedCircuits] = useState<CircuitSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!userName) {
      navigate('/');
      return;
    }

    loadTrash();
  }, [userName]);

  async function loadTrash() {
    try {
      setIsLoading(true);
      setLoadError('');
      const data = await circuitsApi.getTrash();
      setTrashedCircuits(data);
    } catch {
      setLoadError('Could not load trash. Is the API running?');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRestore(id: string) {
    await circuitsApi.restore(id);
    setTrashedCircuits((current) => current.filter((circuit) => circuit.id !== id));
  }

  async function handleDeleteForever(id: string) {
    const confirmed = window.confirm(
      'This circuit will be permanently deleted. This cannot be undone. Continue?',
    );
    if (!confirmed) return;

    await circuitsApi.permanentDelete(id);
    setTrashedCircuits((current) => current.filter((circuit) => circuit.id !== id));
  }

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />

      <main className="flex-1 px-10 py-8">
        <h1 className="text-2xl font-semibold text-ink">Trash</h1>
        <p className="mt-1 text-sm text-muted">
          Deleted circuits stay here until you restore or permanently delete them.
        </p>

        <div className="mt-8">
          {isLoading && <p className="text-sm text-muted">Loading trash...</p>}

          {loadError && <p className="text-sm text-copperBright">{loadError}</p>}

          {!isLoading && !loadError && trashedCircuits.length === 0 && (
            <div className="rounded-lg border border-dashed border-border py-16 text-center">
              <p className="text-muted">Trash is empty.</p>
            </div>
          )}

          {!isLoading && !loadError && trashedCircuits.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {trashedCircuits.map((circuit) => (
                <TrashCircuitCard
                  key={circuit.id}
                  circuit={circuit}
                  onRestore={handleRestore}
                  onDeleteForever={handleDeleteForever}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}