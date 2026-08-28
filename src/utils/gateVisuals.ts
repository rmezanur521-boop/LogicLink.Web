import type { GateType } from '../types/circuit.types';

export interface Pin {
  x: number;
  y: number;
}

export interface GateVisual {
  label: string;
  width: number;
  height: number;
  inputPins: Pin[];
  outputPin: Pin | null;
}

export const GATE_VISUALS: Record<GateType, GateVisual> = {
  Input: { label: 'INPUT', width: 56, height: 32, inputPins: [], outputPin: { x: 56, y: 16 } },
  Output: { label: 'OUTPUT', width: 56, height: 32, inputPins: [{ x: 0, y: 16 }], outputPin: null },
  Not: { label: 'NOT', width: 56, height: 40, inputPins: [{ x: 0, y: 20 }], outputPin: { x: 56, y: 20 } },
  And: { label: 'AND', width: 64, height: 48, inputPins: [{ x: 0, y: 14 }, { x: 0, y: 34 }], outputPin: { x: 64, y: 24 } },
  Or: { label: 'OR', width: 64, height: 48, inputPins: [{ x: 0, y: 14 }, { x: 0, y: 34 }], outputPin: { x: 64, y: 24 } },
  Xor: { label: 'XOR', width: 64, height: 48, inputPins: [{ x: 0, y: 14 }, { x: 0, y: 34 }], outputPin: { x: 64, y: 24 } },
  Nand: { label: 'NAND', width: 64, height: 48, inputPins: [{ x: 0, y: 14 }, { x: 0, y: 34 }], outputPin: { x: 64, y: 24 } },
  Nor: { label: 'NOR', width: 64, height: 48, inputPins: [{ x: 0, y: 14 }, { x: 0, y: 34 }], outputPin: { x: 64, y: 24 } },
};

export const PALETTE_GATE_TYPES: GateType[] = [
  'Input',
  'Output',
  'And',
  'Or',
  'Not',
  'Xor',
  'Nand',
  'Nor',
];

export function snapToGridValue(value: number, gridSize: number, snapEnabled: boolean): number {
  if (!snapEnabled) return value;
  return Math.round(value / gridSize) * gridSize;
}