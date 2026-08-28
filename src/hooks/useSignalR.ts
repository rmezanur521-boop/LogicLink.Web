import { useEffect, useRef, useState } from 'react';
import * as signalR from '@microsoft/signalr';
import { SIGNALR_HUB_URL } from '../services/api';
import type { Gate, Wire } from '../types/circuit.types';
import type { CursorPosition, JoinCircuitResult, Participant } from '../types/signalr.types';

interface UseSignalROptions {
  circuitId: string;
  displayName: string;
  onGateAdded: (gate: Gate) => void;
  onGateMoved: (gate: Gate) => void;
  onGateDeleted: (gateId: string) => void;
  onWireAdded: (wire: Wire) => void;
  onWireDeleted: (wireId: string) => void;
  onCursorMoved: (cursor: CursorPosition) => void;
}

export function useSignalR(options: UseSignalROptions) {
  const { circuitId, displayName } = options;
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const connectionRef = useRef<signalR.HubConnection | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [selfConnectionId, setSelfConnectionId] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl(SIGNALR_HUB_URL)
      .withAutomaticReconnect()
      .build();

    connection.on('UserJoined', (participant: Participant) => {
      setParticipants((current) => [
        ...current.filter((p) => p.connectionId !== participant.connectionId),
        participant,
      ]);
    });

    connection.on('UserLeft', (_connectionId: string, remaining: Participant[]) => {
      setParticipants(remaining);
    });

    connection.on('CursorMoved', (cursor: CursorPosition) => optionsRef.current.onCursorMoved(cursor));
    connection.on('GateAdded', (gate: Gate) => optionsRef.current.onGateAdded(gate));
    connection.on('GateMoved', (gate: Gate) => optionsRef.current.onGateMoved(gate));
    connection.on('GateDeleted', (gateId: string) => optionsRef.current.onGateDeleted(gateId));
    connection.on('WireAdded', (wire: Wire) => optionsRef.current.onWireAdded(wire));
    connection.on('WireDeleted', (wireId: string) => optionsRef.current.onWireDeleted(wireId));

    connection.onreconnected(() => setIsConnected(true));
    connection.onreconnecting(() => setIsConnected(false));
    connection.onclose(() => setIsConnected(false));

    connection
      .start()
      .then(() => connection.invoke<JoinCircuitResult>('JoinCircuit', circuitId, displayName))
      .then((result) => {
        setParticipants(result.participants);
        setSelfConnectionId(connection.connectionId);
        setIsConnected(true);
      })
      .catch(() => setIsConnected(false));

    connectionRef.current = connection;

    return () => {
      connection.stop();
    };
  }, [circuitId, displayName]);

  function moveCursor(x: number, y: number) {
    connectionRef.current?.invoke('MoveCursor', circuitId, x, y).catch(() => {});
  }

  async function addGate(gate: Gate): Promise<Gate> {
    return connectionRef.current!.invoke<Gate>('AddGate', circuitId, gate);
  }

  function moveGate(gateId: string, x: number, y: number, rotation: number) {
    connectionRef.current
      ?.invoke('MoveGate', circuitId, { gateId, x, y, rotation })
      .catch(() => {});
  }

  function deleteGate(gateId: string) {
    connectionRef.current?.invoke('DeleteGate', circuitId, gateId).catch(() => {});
  }

  async function addWire(wire: Wire): Promise<Wire> {
    return connectionRef.current!.invoke<Wire>('AddWire', circuitId, wire);
  }

  function deleteWire(wireId: string) {
    connectionRef.current?.invoke('DeleteWire', circuitId, wireId).catch(() => {});
  }

  return {
    participants,
    selfConnectionId,
    isConnected,
    moveCursor,
    addGate,
    moveGate,
    deleteGate,
    addWire,
    deleteWire,
  };
}