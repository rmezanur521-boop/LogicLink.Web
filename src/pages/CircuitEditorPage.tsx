import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EditorTopBar from '../components/editor/EditorTopBar';
import GatePalette from '../components/editor/GatePalette';
import CanvasBoard from '../components/editor/CanvasBoard';
import { circuitsApi } from '../services/api';
import type { CircuitDetail, Gate, GateType } from '../types/circuit.types';
import { getUserName } from '../utils/storage';

export default function CircuitEditorPage() {
  const { circuitId } = useParams();
  const navigate = useNavigate();
  const userName = getUserName();

  const [circuit, setCircuit] = useState<CircuitDetail | null>(null);
  const [gates, setGates] = useState<Gate[]>([]);
  const [selectedGateId, setSelectedGateId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!userName) {
      navigate('/');
      return;
    }
    if (circuitId) {
      loadCircuit(circuitId);
    }
  }, [circuitId, userName]);

  async function loadCircuit(id: string) {
    try {
      setIsLoading(true);
      setLoadError('');
      const data = await circuitsApi.getById(id);
      setCircuit(data);
      setGates(data.gates);
    } catch {
      setLoadError('Could not load this circuit. Is the API running?');
    } finally {
      setIsLoading(false);
    }
  }

  function handleAddGate(gateType: GateType, x: number, y: number) {
    if (!circuitId) return;

    const newGate: Gate = {
      id: crypto.randomUUID(),
      circuitId,
      type: gateType,
      x,
      y,
      rotation: 0,
      label: gateType,
      inputValue: gateType === 'Input' ? false : null,
    };

    setGates((current) => [...current, newGate]);
    setSelectedGateId(newGate.id);
  }

  function handleMoveGate(gateId: string, x: number, y: number) {
    setGates((current) =>
      current.map((gate) => (gate.id === gateId ? { ...gate, x, y } : gate)),
    );
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedGateId) {
        setGates((current) => current.filter((gate) => gate.id !== selectedGateId));
        setSelectedGateId(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGateId]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <p className="text-muted">Loading circuit...</p>
      </div>
    );
  }

  if (loadError || !circuit) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <p className="text-copperBright">{loadError || 'Circuit not found.'}</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-bg">
      <EditorTopBar circuitName={circuit.name} />

      <div className="flex flex-1 overflow-hidden">
        <GatePalette />
        <CanvasBoard
          gates={gates}
          gridSize={circuit.gridSize}
          snapToGrid={circuit.snapToGrid}
          selectedGateId={selectedGateId}
          onSelectGate={setSelectedGateId}
          onAddGate={handleAddGate}
          onMoveGate={handleMoveGate}
        />
      </div>
    </div>
  );
}