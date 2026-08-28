import type { Gate } from '../types/circuit.types';
import { GATE_VISUALS } from './gateVisuals';

export function getOutputPinPosition(gate: Gate): { x: number; y: number } | null {
  const visual = GATE_VISUALS[gate.type];
  if (!visual.outputPin) return null;
  return { x: gate.x + visual.outputPin.x, y: gate.y + visual.outputPin.y };
}

export function getInputPinPosition(gate: Gate, pinIndex: number): { x: number; y: number } | null {
  const visual = GATE_VISUALS[gate.type];
  const pin = visual.inputPins[pinIndex];
  if (!pin) return null;
  return { x: gate.x + pin.x, y: gate.y + pin.y };
}

export function wirePathD(x1: number, y1: number, x2: number, y2: number): string {
  const midX = (x1 + x2) / 2;
  return `M ${x1},${y1} C ${midX},${y1} ${midX},${y2} ${x2},${y2}`;
}

export function distance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.hypot(x2 - x1, y2 - y1);
}