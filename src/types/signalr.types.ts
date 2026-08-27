import type { Gate, Wire } from './circuit.types';

export interface Participant {
  connectionId: string;
  displayName: string;
  color: string;
}

export interface JoinCircuitResult {
  displayName: string;
  color: string;
  participants: Participant[];
}

export interface CursorPosition {
  connectionId: string;
  displayName: string;
  x: number;
  y: number;
}

export interface MoveGateRequest {
  gateId: string;
  x: number;
  y: number;
  rotation: number;
}

// Event names the client listens to (server -> client), as raised in CircuitHub.
export interface CircuitHubServerEvents {
  UserJoined: (participant: Participant) => void;
  UserLeft: (connectionId: string, remaining: Participant[]) => void;
  CursorMoved: (position: CursorPosition) => void;
  GateAdded: (gate: Gate) => void;
  GateMoved: (gate: Gate) => void;
  GateDeleted: (gateId: string) => void;
  WireAdded: (wire: Wire) => void;
  WireDeleted: (wireId: string) => void;
}