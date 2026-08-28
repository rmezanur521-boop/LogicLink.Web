import { useRef, useState } from 'react';
import type { Gate, GateType, Wire } from '../../types/circuit.types';
import type { CursorPosition } from '../../types/signalr.types';
import GateNode from '../gates/GateNode';
import RemoteCursor from '../RemoteCursor';
import { GATE_VISUALS, snapToGridValue } from '../../utils/gateVisuals';
import {
  distance,
  getInputPinPosition,
  getOutputPinPosition,
  wirePathD,
} from '../../utils/wireGeometry';

interface CanvasBoardProps {
  gates: Gate[];
  wires: Wire[];
  gridSize: number;
  snapToGrid: boolean;
  gridStyle: 'dots' | 'lines';
  selectedGateId: string | null;
  selectedWireId: string | null;
  remoteCursors: CursorPosition[];
  showRemoteCursors: boolean;
  onSelectGate: (gateId: string | null) => void;
  onSelectWire: (wireId: string | null) => void;
  onAddGate: (gateType: GateType, x: number, y: number) => void;
  onMoveGate: (gateId: string, x: number, y: number) => void;
  onAddWire: (fromGateId: string, fromPinIndex: number, toGateId: string, toPinIndex: number) => void;
  onCursorPositionChange: (x: number, y: number) => void;
}

const PIN_SNAP_RADIUS = 14;

export default function CanvasBoard({
  gates,
  wires,
  gridSize,
  snapToGrid,
  gridStyle,
  selectedGateId,
  selectedWireId,
  remoteCursors,
  showRemoteCursors,
  onSelectGate,
  onSelectWire,
  onAddGate,
  onMoveGate,
  onAddWire,
  onCursorPositionChange,
}: CanvasBoardProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [draggingGateId, setDraggingGateId] = useState<string | null>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  const [wireDraft, setWireDraft] = useState<{
    fromGateId: string;
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
  } | null>(null);

  function toCanvasPoint(clientX: number, clientY: number) {
    const rect = svgRef.current!.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  function handleDragOver(event: React.DragEvent) {
    event.preventDefault();
  }

  function handleDrop(event: React.DragEvent) {
    event.preventDefault();
    const gateType = event.dataTransfer.getData('application/logiclink-gate-type') as GateType;
    if (!gateType) return;

    const point = toCanvasPoint(event.clientX, event.clientY);
    const visual = GATE_VISUALS[gateType];
    const x = snapToGridValue(point.x - visual.width / 2, gridSize, snapToGrid);
    const y = snapToGridValue(point.y - visual.height / 2, gridSize, snapToGrid);
    onAddGate(gateType, x, y);
  }

  function handleGatePointerDown(event: React.PointerEvent, gateId: string) {
    event.stopPropagation();
    const gate = gates.find((g) => g.id === gateId);
    if (!gate) return;

    const point = toCanvasPoint(event.clientX, event.clientY);
    dragOffset.current = { x: point.x - gate.x, y: point.y - gate.y };
    setDraggingGateId(gateId);
    onSelectGate(gateId);
    onSelectWire(null);
  }

  function handleOutputPinPointerDown(event: React.PointerEvent, gateId: string) {
    event.stopPropagation();
    const gate = gates.find((g) => g.id === gateId);
    if (!gate) return;

    const pinPos = getOutputPinPosition(gate);
    if (!pinPos) return;

    setWireDraft({ fromGateId: gateId, fromX: pinPos.x, fromY: pinPos.y, toX: pinPos.x, toY: pinPos.y });
  }

  function handlePointerMove(event: React.PointerEvent) {
    const point = toCanvasPoint(event.clientX, event.clientY);
    onCursorPositionChange(point.x, point.y);

    if (wireDraft) {
      setWireDraft({ ...wireDraft, toX: point.x, toY: point.y });
      return;
    }

    if (draggingGateId) {
      const x = snapToGridValue(point.x - dragOffset.current.x, gridSize, snapToGrid);
      const y = snapToGridValue(point.y - dragOffset.current.y, gridSize, snapToGrid);
      onMoveGate(draggingGateId, x, y);
    }
  }

  function handlePointerUp(event: React.PointerEvent) {
    if (wireDraft) {
      const point = toCanvasPoint(event.clientX, event.clientY);
      const target = findNearestInputPin(point.x, point.y);

      if (target && target.gateId !== wireDraft.fromGateId) {
        onAddWire(wireDraft.fromGateId, 0, target.gateId, target.pinIndex);
      }

      setWireDraft(null);
    }

    setDraggingGateId(null);
  }

  function findNearestInputPin(x: number, y: number) {
    for (const gate of gates) {
      const visual = GATE_VISUALS[gate.type];
      for (let pinIndex = 0; pinIndex < visual.inputPins.length; pinIndex++) {
        const pinPos = getInputPinPosition(gate, pinIndex);
        if (pinPos && distance(x, y, pinPos.x, pinPos.y) <= PIN_SNAP_RADIUS) {
          return { gateId: gate.id, pinIndex };
        }
      }
    }
    return null;
  }

  const backgroundStyle =
    gridStyle === 'dots'
      ? {
          backgroundImage: 'radial-gradient(#22322A 1.2px, transparent 1.2px)',
          backgroundSize: `${gridSize}px ${gridSize}px`,
        }
      : {
          backgroundImage:
            'linear-gradient(#22322A 1px, transparent 1px), linear-gradient(90deg, #22322A 1px, transparent 1px)',
          backgroundSize: `${gridSize}px ${gridSize}px`,
        };

  return (
    <svg
      ref={svgRef}
      className="h-full w-full flex-1 bg-bg"
      style={backgroundStyle}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={() => {
        onSelectGate(null);
        onSelectWire(null);
      }}
    >
      {wires.map((wire) => {
        const fromGate = gates.find((g) => g.id === wire.fromGateId);
        const toGate = gates.find((g) => g.id === wire.toGateId);
        if (!fromGate || !toGate) return null;

        const from = getOutputPinPosition(fromGate);
        const to = getInputPinPosition(toGate, wire.toPinIndex);
        if (!from || !to) return null;

        return (
          <path
            key={wire.id}
            d={wirePathD(from.x, from.y, to.x, to.y)}
            fill="none"
            stroke={wire.id === selectedWireId ? '#E0975A' : '#4FB8A6'}
            strokeWidth={wire.id === selectedWireId ? 2.5 : 1.8}
            onClick={(event) => {
              event.stopPropagation();
              onSelectWire(wire.id);
              onSelectGate(null);
            }}
            className="cursor-pointer"
          />
        );
      })}

      {wireDraft && (
        <path
          d={wirePathD(wireDraft.fromX, wireDraft.fromY, wireDraft.toX, wireDraft.toY)}
          fill="none"
          stroke="#4FB8A6"
          strokeWidth={1.8}
          strokeDasharray="5 4"
        />
      )}

      {gates.map((gate) => (
        <GateNode
          key={gate.id}
          gate={gate}
          isSelected={gate.id === selectedGateId}
          onPointerDown={handleGatePointerDown}
          onOutputPinPointerDown={handleOutputPinPointerDown}
        />
      ))}

      {showRemoteCursors &&
        remoteCursors.map((cursor) => <RemoteCursor key={cursor.connectionId} cursor={cursor} />)}
    </svg>
  );
}