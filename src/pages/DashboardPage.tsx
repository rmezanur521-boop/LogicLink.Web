import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import CircuitCard from '../components/CircuitCard';
import CreateCircuitModal from '../components/CreateCircuitModal';
import Footer from '../components/Footer';
import AboutModal from '../components/AboutModal';
import PrivacyModal from '../components/PrivacyModal';
import { circuitsApi } from '../services/api';
import type { CircuitSummary } from '../types/circuit.types';
import { getUserName } from '../utils/storage';

type FilterMode = 'all' | 'mine';
type ModalType = 'about' | 'privacy' | null;

export default function DashboardPage() {
  const navigate = useNavigate();
  const userName = getUserName();

  const [circuits, setCircuits] = useState<CircuitSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  useEffect(() => {
    if (!userName) {
      navigate('/');
      return;
    }

    loadCircuits();
  }, [userName]);

  async function loadCircuits() {
    try {
      setIsLoading(true);
      setLoadError('');
      const data = await circuitsApi.getAll();
      setCircuits(data);
    } catch {
      setLoadError('Could not load circuits. Is the API running?');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCreate(name: string, gridSize: number) {
    if (!userName) return;

    try {
      setIsSubmitting(true);
      const created = await circuitsApi.create({ name, ownerName: userName, gridSize });
      navigate(`/circuit/${created.id}`);
    } catch {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm('Move this circuit to trash?');
    if (!confirmed) return;

    await circuitsApi.softDelete(id);
    setCircuits((current) => current.filter((circuit) => circuit.id !== id));
  }

  const visibleCircuits = useMemo(() => {
    return circuits
      .filter((circuit) => (filterMode === 'mine' ? circuit.ownerName === userName : true))
      .filter((circuit) => circuit.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [circuits, filterMode, searchTerm, userName]);

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 px-10 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-ink">All circuits</h1>
              <p className="mt-1 text-sm text-muted">
                Signed in as <span className="text-copper">{userName}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="rounded-md bg-copper px-5 py-2.5 text-sm font-semibold text-[#12201A] hover:bg-copperBright"
            >
              + New circuit
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search circuits..."
              className="w-64 rounded-md border border-borderLight bg-panel2 px-4 py-2 text-sm text-ink outline-none focus:border-teal"
            />

            <div className="flex overflow-hidden rounded-md border border-borderLight">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-4 py-2 text-sm ${filterMode === 'all' ? 'bg-panel2 text-ink' : 'text-muted'}`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('mine')}
                className={`px-4 py-2 text-sm ${filterMode === 'mine' ? 'bg-panel2 text-ink' : 'text-muted'}`}
              >
                My circuits
              </button>
            </div>
          </div>

          <div className="mt-8">
            {isLoading && <p className="text-sm text-muted">Loading circuits...</p>}

            {loadError && <p className="text-sm text-copperBright">{loadError}</p>}

            {!isLoading && !loadError && visibleCircuits.length === 0 && (
              <div className="rounded-lg border border-dashed border-border py-16 text-center">
                <p className="text-muted">No circuits yet.</p>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="mt-3 text-sm text-teal hover:underline"
                >
                  Create your first circuit
                </button>
              </div>
            )}

            {!isLoading && !loadError && visibleCircuits.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {visibleCircuits.map((circuit) => (
                  <CircuitCard key={circuit.id} circuit={circuit} onDelete={handleDelete} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      <Footer onAboutClick={() => setActiveModal('about')} onPrivacyClick={() => setActiveModal('privacy')} />

      {isModalOpen && (
        <CreateCircuitModal
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreate}
          isSubmitting={isSubmitting}
        />
      )}

      {activeModal === 'about' && <AboutModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'privacy' && <PrivacyModal onClose={() => setActiveModal(null)} />}
    </div>
  );
}