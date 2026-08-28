import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EditorTopBar from '../components/editor/EditorTopBar';
import GatePalette from '../components/editor/GatePalette';
import CanvasBoard from '../components/editor/CanvasBoard';
import PropertiesPanel from '../components/editor/PropertiesPanel';
import SettingsModal, { AppearanceSettings } from '../components/SettingsModal';
import SimulationPanel from '../components/simulation/SimulationPanel';
import TruthTablePanel from '../components/truthtable/TruthTablePanel';
import { circuitsApi } from '../services/api';
import { useSignalR } from '../hooks/useSignalR';
import { throttle } from '../utils/throttle';
import type { CircuitDetail, Gate, GateType, Wire } from '../types/circuit.types';
import type { CursorPosition } from '../types/signalr.types';
import { getUserName } from '../utils/storage';

type EditorTab = 'editor' | 'simulate' | 'truthtable';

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
  const [remoteCursorsById, setRemoteCursorsById] = useState<Record<string, CursorPosition>>({});
  const [activeTab, setActiveTab] = useState<EditorTab>('editor');

  const signalR = useSignalR({
    circuitId: circuitId ?? '',
    displayName: userName ?? 'Guest',
    onGateAdded: (gate) => setGates((current) => [...current, gate]),
    onGateMoved: (gate) => setGates((current) => current.map((g) => (g.id === gate.id ? gate : g))),
    onGateDeleted: (gateId) => {
      setGates((current) => current.filter((gate) => gate.id !== gateId));
      setWires((current) => current.filter((wire) => wire.fromGateId !== gateId && wire.toGateId !== gateId));
    },
    onWireAdded: (wire) => setWires((current) => [...current, wire]),
    onWireDeleted: (wireId) => setWires((current) => current.filter((wire) => wire.id !== wireId)),
    onCursorMoved: (cursor) =>
      setRemoteCursorsById((current) => ({ ...current, [cursor.connectionId]: cursor })),
  });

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

  async function handleAddGate(gateType: GateType, x: number, y: number) {
    if (!circuitId) return;

    const draftGate: Gate = {
      id: crypto.randomUUID(),
      circuitId,
      type: gateType,
      x,
      y,
      rotation: 0,
      label: gateType,
      inputValue: gateType === 'Input' ? false : null,
    };

    const savedGate = await signalR.addGate(draftGate);
    setGates((current) => [...current, savedGate]);
    setSelectedGateId(savedGate.id);
    setSelectedWireId(null);
  }

  const sendMoveGate = throttle((gateId: string, x: number, y: number, rotation: number) => {
    signalR.moveGate(gateId, x, y, rotation);
  }, 50);

  function handleMoveGate(gateId: string, x: number, y: number) {
    setGates((current) => current.map((gate) => (gate.id === gateId ? { ...gate, x, y } : gate)));
    sendMoveGate(gateId, x, y, 0);
  }

  async function handleAddWire(fromGateId: string, fromPinIndex: number, toGateId: string, toPinIndex: number) {
    if (!circuitId) return;

    const alreadyConnected = wires.some(
      (wire) => wire.fromGateId === fromGateId && wire.toGateId === toGateId && wire.toPinIndex === toPinIndex,
    );
    if (alreadyConnected) return;

    const draftWire: Wire = {
      id: crypto.randomUUID(),
      circuitId,
      fromGateId,
      fromPinIndex,
      toGateId,
      toPinIndex,
    };

    const savedWire = await signalR.addWire(draftWire);
    setWires((current) => [...current, savedWire]);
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
    signalR.deleteGate(gateId);
  }

  function deleteWire(wireId: string) {
    setWires((current) => current.filter((wire) => wire.id !== wireId));
    setSelectedWireId(null);
    signalR.deleteWire(wireId);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (activeTab !== 'editor') return;
      if (event.key !== 'Delete' && event.key !== 'Backspace') return;
      if (selectedGateId) deleteGate(selectedGateId);
      if (selectedWireId) deleteWire(selectedWireId);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGateId, selectedWireId, activeTab]);

  const sendCursorPosition = throttle((x: number, y: number) => {
    signalR.moveCursor(x, y);
  }, 50);

  async function handleSaveGeneralSettings(
    name: string,
    gridSize: number,
    snapToGrid: boolean,
    showGateLabels: boolean,
  ) {
    if (!circuitId || !circuit) return;

    try {
      setIsSavingSettings(true);
      const updated = await circuitsApi.updateSettings(circuitId, { name, gridSize, snapToGrid, showGateLabels });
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
  const remoteCursors = Object.values(remoteCursorsById);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <p className="text-muted">Loading circuit...</p>
      </div>
    );
  }

  if (loadError || !circuit || !circuitId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <p className="text-copperBright">{loadError || 'Circuit not found.'}</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-bg">
      <EditorTopBar
        circuitName={circuit.name}
        participants={signalR.participants}
        selfConnectionId={signalR.selfConnectionId}
        isConnected={signalR.isConnected}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {activeTab === 'editor' && (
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
            remoteCursors={remoteCursors}
            showRemoteCursors={appearance.showRemoteCursors}
            onSelectGate={setSelectedGateId}
            onSelectWire={setSelectedWireId}
            onAddGate={handleAddGate}
            onMoveGate={handleMoveGate}
            onAddWire={handleAddWire}
            onCursorPositionChange={sendCursorPosition}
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
      )}

      {activeTab === 'simulate' && (
        <SimulationPanel
          circuitId={circuitId}
          gates={gates}
          wires={wires}
          collaboratorCount={signalR.participants.length}
          isConnected={signalR.isConnected}
        />
      )}

      {activeTab === 'truthtable' && (
        <TruthTablePanel
          circuitId={circuitId}
          circuitName={circuit.name}
          gates={gates}
          wires={wires}
          collaboratorCount={signalR.participants.length}
          isConnected={signalR.isConnected}
        />
      )}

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