// These types mirror LogicLink.Api DTOs (System.Text.Json serializes to camelCase,
// and GateType now serializes as its C# enum member name after JsonStringEnumConverter).
export type GateType =
  | 'Input'
  | 'Output'
  | 'And'
  | 'Or'
  | 'Not'
  | 'Xor'
  | 'Nand'
  | 'Nor';

export interface Gate {
  id: string;
  circuitId: string;
  type: GateType;
  x: number;
  y: number;
  rotation: number;
  label: string;
  inputValue: boolean | null;
}

export interface Wire {
  id: string;
  circuitId: string;
  fromGateId: string;
  fromPinIndex: number;
  toGateId: string;
  toPinIndex: number;
}

export interface CircuitSummary {
  id: string;
  name: string;
  ownerName: string;
  gridSize: number;
  updatedAt: string;
}

export interface CircuitDetail {
  id: string;
  name: string;
  ownerName: string;
  gridSize: number;
  snapToGrid: boolean;
  showGateLabels: boolean;
  createdAt: string;
  updatedAt: string;
  gates: Gate[];
  wires: Wire[];
}

export interface CreateCircuitRequest {
  name: string;
  ownerName: string;
  gridSize?: number;
}

export interface UpdateCircuitSettingsRequest {
  name: string;
  gridSize: number;
  snapToGrid: boolean;
  showGateLabels: boolean;
}

export interface SimulateRequest {
  inputOverrides: Record<string, boolean>;
}

export interface GateValue {
  gateId: string;
  label: string;
  value: boolean;
}

export interface SimulationResult {
  gateValues: Record<string, boolean>;
  outputs: GateValue[];
}

export interface TruthTableRow {
  inputs: boolean[];
  outputs: boolean[];
}

export interface TruthTable {
  inputLabels: string[];
  outputLabels: string[];
  rows: TruthTableRow[];
}