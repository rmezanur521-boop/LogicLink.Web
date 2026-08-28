import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EditorTopBar from '../components/editor/EditorTopBar';
import GatePalette from '../components/editor/GatePalette';
import CanvasBoard from '../components/editor/CanvasBoard';
import PropertiesPanel from '../components/editor/PropertiesPanel';
import SettingsModal, { AppearanceSettings } from '../components/SettingsModal';
import { circuitsApi } from '../services/api';
import type { CircuitDetail, Gate, GateType, Wire } from '../types/circuit.types';
import { getUserName } from '../utils/storage';

const DEFAULT_APPEARANCE: AppearanceSettings = {
  gridStyle: 'dots',
  showAlignmentGuides: true,
  showRemoteCursors: true,
};

export default function CircuitEditorPage() {
  const { circuitId } = useParams();
  const navigate = useNavigate();
  const userName = getUserName();

  const [circuit, setCircuit] = useState<CircuitDetail | null>(null);
  const [gates, setGates] = useState<Gate[]>([]);
  const [wires, setWires] = useState<Wire[]>([]);
  const [selectedGateId, setSelectedGateId] = useState<string | null>(null);
  const [selectedWireId, setSelectedWireId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [appearance, setAppearance] = useState<AppearanceSettings>(DEFAULT_APPEARANCE);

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
      setWires(data.wires);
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
    setSelectedWireId(null);
  }

  function handleMoveGate(gateId: string, x: number, y: number) {
    setGates((current) => current.map((gate) => (gate.id === gateId ? { ...gate, x, y } : gate)));
  }

  function handleAddWire(fromGateId: string, fromPinIndex: number, toGateId: string, toPinIndex: number) {
    if (!circuitId) return;

    const alreadyConnected = wires.some(
      (wire) => wire.fromGateId === fromGateId && wire.toGateId === toGateId && wire.toPinIndex === toPinIndex,
    );
    if (alreadyConnected) return;

    const newWire: Wire = {
      id: crypto.randomUUID(),
      circuitId,
      fromGateId,
      fromPinIndex,
      toGateId,
      toPinIndex,
    };
    setWires((current) => [...current, newWire]);
  }

  function handleLabelChange(gateId: string, label: string) {
    setGates((current) => current.map((gate) => (gate.id === gateId ? { ...gate, label } : gate)));
  }

  function handleToggleInputValue(gateId: string) {
    setGates((current) =>
      current.map((gate) => (gate.id === gateId ? { ...gate, inputValue: !gate.inputValue } : gate)),
    );
  }

  function deleteGate(gateId: string) {
    setGates((current) => current.filter((gate) => gate.id !== gateId));
    setWires((current) => current.filter((wire) => wire.fromGateId !== gateId && wire.toGateId !== gateId));
    setSelectedGateId(null);
  }

  function deleteWire(wireId: string) {
    setWires((current) => current.filter((wire) => wire.id !== wireId));
    setSelectedWireId(null);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Delete' && event.key !== 'Backspace') return;
      if (selectedGateId) deleteGate(selectedGateId);
      if (selectedWireId) deleteWire(selectedWireId);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGateId, selectedWireId]);

  async function handleSaveGeneralSettings(
    name: string,
    gridSize: number,
    snapToGrid: boolean,
    showGateLabels: boolean,
  ) {
    if (!circuitId || !circuit) return;

    try {
      setIsSavingSettings(true);
      const updated = await circuitsApi.updateSettings(circuitId, {
        name,
        gridSize,
        snapToGrid,
        showGateLabels,
      });
      setCircuit((current) =>
        current
          ? {
              ...current,
              name: updated.name,
              gridSize: updated.gridSize,
              snapToGrid: updated.snapToGrid,
              showGateLabels: updated.showGateLabels,
              updatedAt: updated.updatedAt,
            }
          : current,
      );
      setIsSettingsOpen(false);
    } finally {
      setIsSavingSettings(false);
    }
  }

  const selectedGate = gates.find((gate) => gate.id === selectedGateId) ?? null;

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
      <EditorTopBar circuitName={circuit.name} onOpenSettings={() => setIsSettingsOpen(true)} />

      <div className="flex flex-1 overflow-hidden">
        <GatePalette />
        <CanvasBoard
          gates={gates}
          wires={wires}
          gridSize={circuit.gridSize}
          snapToGrid={circuit.snapToGrid}
          gridStyle={appearance.gridStyle}
          selectedGateId={selectedGateId}
          selectedWireId={selectedWireId}
          onSelectGate={setSelectedGateId}
          onSelectWire={setSelectedWireId}
          onAddGate={handleAddGate}
          onMoveGate={handleMoveGate}
          onAddWire={handleAddWire}
        />
        {selectedGate && (
          <PropertiesPanel
            gate={selectedGate}
            onLabelChange={handleLabelChange}
            onToggleInputValue={handleToggleInputValue}
            onDelete={deleteGate}
          />
        )}
      </div>

      {isSettingsOpen && (
        <SettingsModal
          circuit={circuit}
          appearance={appearance}
          onAppearanceChange={setAppearance}
          onClose={() => setIsSettingsOpen(false)}
          onSaveGeneral={handleSaveGeneralSettings}
          isSaving={isSavingSettings}
        />
      )}
    </div>
  );
}