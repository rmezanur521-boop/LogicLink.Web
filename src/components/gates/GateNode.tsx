import type { Gate } from '../../types/circuit.types';
import { GATE_VISUALS } from '../../utils/gateVisuals';

interface GateNodeProps {
  gate: Gate;
  isSelected: boolean;
  onPointerDown: (event: React.PointerEvent, gateId: string) => void;
  onOutputPinPointerDown: (event: React.PointerEvent, gateId: string) => void;
}

export function GateShape({ gate }: { gate: Gate }) {
  const stroke = '#EDE9DD';
  const teal = '#4FB8A6';

  switch (gate.type) {
    case 'Input':
      return (
        <>
          <rect x={0} y={0} width={56} height={32} rx={5} fill="#1C2E27" stroke="#C1793F" strokeWidth={1.4} />
          <circle cx={12} cy={16} r={5} fill={gate.inputValue ? teal : '#2A3F35'} />
        </>
      );
    case 'Output':
      return <circle cx={28} cy={16} r={16} fill="#1C2E27" stroke={teal} strokeWidth={1.4} />;
    case 'Not':
      return (
        <>
          <path d="M0,0 L44,20 L0,40 Z" fill="#1C2E27" stroke={stroke} strokeWidth={1.4} />
          <circle cx={50} cy={20} r={6} fill="#1C2E27" stroke={stroke} strokeWidth={1.4} />
        </>
      );
    case 'And':
      return <path d="M0,4 H32 A20 20 0 0 1 32,44 H0 Z" fill="#1C2E27" stroke={stroke} strokeWidth={1.4} />;
    case 'Nand':
      return (
        <>
          <path d="M0,4 H30 A18 18 0 0 1 30,44 H0 Z" fill="#1C2E27" stroke={stroke} strokeWidth={1.4} />
          <circle cx={58} cy={24} r={6} fill="#1C2E27" stroke={stroke} strokeWidth={1.4} />
        </>
      );
    case 'Or':
      return <path d="M0,4 Q24,24 0,44 Q40,44 58,24 Q40,4 0,4 Z" fill="#1C2E27" stroke={stroke} strokeWidth={1.4} />;
    case 'Nor':
      return (
        <>
          <path d="M0,4 Q22,24 0,44 Q36,44 52,24 Q36,4 0,4 Z" fill="#1C2E27" stroke={stroke} strokeWidth={1.4} />
          <circle cx={58} cy={24} r={6} fill="#1C2E27" stroke={stroke} strokeWidth={1.4} />
        </>
      );
    case 'Xor':
      return (
        <>
          <path d="M6,4 Q30,24 6,44 Q46,44 64,24 Q46,4 6,4 Z" fill="#1C2E27" stroke={teal} strokeWidth={1.4} />
          <path d="M0,4 Q20,24 0,44" fill="none" stroke={teal} strokeWidth={1.2} />
        </>
      );
    default:
      return null;
  }
}

export default function GateNode({
  gate,
  isSelected,
  onPointerDown,
  onOutputPinPointerDown,
}: GateNodeProps) {
  const visual = GATE_VISUALS[gate.type];

  return (
    <g transform={`translate(${gate.x}, ${gate.y})`}>
      {isSelected && (
        <rect
          x={-4}
          y={-4}
          width={visual.width + 8}
          height={visual.height + 8}
          rx={6}
          fill="none"
          stroke="#4FB8A6"
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
      )}

      <g onPointerDown={(event) => onPointerDown(event, gate.id)} className="cursor-move">
        <GateShape gate={gate} />
      </g>

      {visual.inputPins.map((pin, index) => (
        <circle key={`in-${index}`} cx={pin.x} cy={pin.y} r={4} fill="#C1793F" />
      ))}

      {visual.outputPin && (
        <circle
          cx={visual.outputPin.x}
          cy={visual.outputPin.y}
          r={5}
          fill="#4FB8A6"
          className="cursor-crosshair"
          onPointerDown={(event) => onOutputPinPointerDown(event, gate.id)}
        />
      )}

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
    </g>
  );
}