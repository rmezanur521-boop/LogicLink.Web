import { useRef, useState } from 'react';
import type { Gate, GateType } from '../../types/circuit.types';
import GateNode from '../gates/GateNode';
import { GATE_VISUALS, snapToGridValue } from '../../utils/gateVisuals';

interface CanvasBoardProps {
  gates: Gate[];
  gridSize: number;
  snapToGrid: boolean;
  selectedGateId: string | null;
  onSelectGate: (gateId: string | null) => void;
  onAddGate: (gateType: GateType, x: number, y: number) => void;
  onMoveGate: (gateId: string, x: number, y: number) => void;
}

export default function CanvasBoard({
  gates,
  gridSize,
  snapToGrid,
  selectedGateId,
  onSelectGate,
  onAddGate,
  onMoveGate,
}: CanvasBoardProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [draggingGateId, setDraggingGateId] = useState<string | null>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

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
  }

  function handlePointerMove(event: React.PointerEvent) {
    if (!draggingGateId) return;

    const point = toCanvasPoint(event.clientX, event.clientY);
    const x = snapToGridValue(point.x - dragOffset.current.x, gridSize, snapToGrid);
    const y = snapToGridValue(point.y - dragOffset.current.y, gridSize, snapToGrid);
    onMoveGate(draggingGateId, x, y);
  }

  function handlePointerUp() {
    setDraggingGateId(null);
  }

  return (
    <svg
      ref={svgRef}
      className="h-full w-full flex-1 bg-bg"
      style={{
        backgroundImage: 'radial-gradient(#22322A 1.2px, transparent 1.2px)',
        backgroundSize: `${gridSize}px ${gridSize}px`,
      }}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={() => onSelectGate(null)}
    >
      {gates.map((gate) => (
        <GateNode
          key={gate.id}
          gate={gate}
          isSelected={gate.id === selectedGateId}
          onPointerDown={handleGatePointerDown}
        />
      ))}
    </svg>
  );
}