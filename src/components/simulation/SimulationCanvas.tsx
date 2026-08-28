import type { Gate, Wire } from '../../types/circuit.types';
import { GateShape } from '../gates/GateNode';
import { GATE_VISUALS } from '../../utils/gateVisuals';
import { getInputPinPosition, getOutputPinPosition, wirePathD } from '../../utils/wireGeometry';

interface SimulationCanvasProps {
  gates: Gate[];
  wires: Wire[];
  gateValues: Record<string, boolean>;
}

export default function SimulationCanvas({ gates, wires, gateValues }: SimulationCanvasProps) {
  return (
    <svg
      className="h-full w-full"
      style={{
        backgroundImage: 'radial-gradient(#1E2E27 1.2px, transparent 1.2px)',
        backgroundSize: '24px 24px',
      }}
    >
      {wires.map((wire) => {
        const fromGate = gates.find((g) => g.id === wire.fromGateId);
        const toGate = gates.find((g) => g.id === wire.toGateId);
        if (!fromGate || !toGate) return null;

        const from = getOutputPinPosition(fromGate);
        const to = getInputPinPosition(toGate, wire.toPinIndex);
        if (!from || !to) return null;

        const isHigh = gateValues[fromGate.id] === true;

        return (
          <path
            key={wire.id}
            d={wirePathD(from.x, from.y, to.x, to.y)}
            fill="none"
            stroke={isHigh ? '#4FB8A6' : '#3A4F44'}
            strokeWidth={isHigh ? 2.5 : 1.6}
          />
        );
      })}

      {gates.map((gate) => {
        const visual = GATE_VISUALS[gate.type];
        const value = gateValues[gate.id];

        return (
          <g key={gate.id} transform={`translate(${gate.x}, ${gate.y})`}>
            <GateShape gate={gate} />

            {visual.outputPin && (
              <circle
                cx={visual.outputPin.x}
                cy={visual.outputPin.y}
                r={5}
                fill={value ? '#4FB8A6' : '#3A4F44'}
              />
            )}
            {visual.inputPins.map((pin, index) => (
              <circle key={index} cx={pin.x} cy={pin.y} r={4} fill="#C1793F" />
            ))}

            <text
              x={visual.width / 2}
              y={visual.height + 16}
              textAnchor="middle"
              fill="#7C8D83"
              fontFamily="IBM Plex Mono, monospace"
              fontSize={10}
            >
              {gate.label}
            </text>

            {value !== undefined && (
              <text
                x={visual.width / 2}
                y={-8}
                textAnchor="middle"
                fill={value ? '#4FB8A6' : '#7C8D83'}
                fontFamily="IBM Plex Mono, monospace"
                fontSize={9}
                fontWeight={700}
              >
                {value ? 'HIGH' : 'LOW'}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}