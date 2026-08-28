import { useEffect, useState } from 'react';
import type { Gate, GateValue, Wire } from '../../types/circuit.types';
import { simulationApi } from '../../services/api';
import InputsPanel from './InputsPanel';
import OutputsPanel from './OutputsPanel';
import SimulationCanvas from './SimulationCanvas';
import { formatRelativeTime } from '../../utils/formatRelativeTime';

interface SimulationPanelProps {
  circuitId: string;
  gates: Gate[];
  wires: Wire[];
  collaboratorCount: number;
  isConnected: boolean;
}

export default function SimulationPanel({
  circuitId,
  gates,
  wires,
  collaboratorCount,
  isConnected,
}: SimulationPanelProps) {
  const inputGates = gates.filter((gate) => gate.type === 'Input');

  const [overrides, setOverrides] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(inputGates.map((gate) => [gate.id, gate.inputValue ?? false])),
  );
  const [gateValues, setGateValues] = useState<Record<string, boolean>>({});
  const [outputs, setOutputs] = useState<GateValue[]>([]);
  const [autoRun, setAutoRun] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [lastRunAt, setLastRunAt] = useState<string | null>(null);

  function handleToggleInput(gateId: string) {
    setOverrides((current) => ({ ...current, [gateId]: !current[gateId] }));
  }

  async function runSimulation() {
    try {
      setIsRunning(true);
      setErrorMessage('');
      const result = await simulationApi.simulate(circuitId, { inputOverrides: overrides });
      setGateValues(result.gateValues);
      setOutputs(result.outputs);
      setLastRunAt(new Date().toISOString());
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Simulation failed.');
      setOutputs([]);
    } finally {
      setIsRunning(false);
    }
  }

  useEffect(() => {
    if (!autoRun) return;
    const timeoutId = setTimeout(runSimulation, 300);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overrides, autoRun]);

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <InputsPanel
          inputGates={inputGates}
          overrides={overrides}
          autoRun={autoRun}
          isRunning={isRunning}
          onToggle={handleToggleInput}
          onAutoRunChange={setAutoRun}
          onRun={runSimulation}
        />

        <div className="flex-1 overflow-hidden">
          <p className="px-8 pt-6 font-mono text-xs tracking-[0.2em] text-muted">LIVE SIGNAL PREVIEW</p>
          <SimulationCanvas gates={gates} wires={wires} gateValues={gateValues} />
        </div>

        <OutputsPanel outputs={outputs} errorMessage={errorMessage} />
      </div>

      <div className="flex items-center justify-between border-t border-border px-6 py-2.5">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-teal' : 'bg-copper'}`} />
          <p className="text-xs text-muted">
            {isConnected ? 'Connected' : 'Connecting'} &middot; {collaboratorCount} collaborator
            {collaboratorCount === 1 ? '' : 's'}
          </p>
        </div>
        <p className="text-xs text-muted">
          {lastRunAt ? `Last run: ${formatRelativeTime(lastRunAt)}` : 'Not run yet'}
        </p>
      </div>
    </div>
  );
}