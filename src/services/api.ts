import type {
  CircuitDetail,
  CircuitSummary,
  CreateCircuitRequest,
  SimulateRequest,
  SimulationResult,
  TruthTable,
  UpdateCircuitSettingsRequest,
} from '../types/circuit.types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const message = body?.message ?? `${response.status} ${response.statusText}`;
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const circuitsApi = {
  getAll: () => apiFetch<CircuitSummary[]>('/api/circuits'),

  getTrash: () => apiFetch<CircuitSummary[]>('/api/circuits/trash'),

  getById: (id: string) => apiFetch<CircuitDetail>(`/api/circuits/${id}`),

  create: (request: CreateCircuitRequest) =>
    apiFetch<CircuitSummary>('/api/circuits', {
      method: 'POST',
      body: JSON.stringify(request),
    }),

  updateSettings: (id: string, request: UpdateCircuitSettingsRequest) =>
    apiFetch<CircuitDetail>(`/api/circuits/${id}/settings`, {
      method: 'PUT',
      body: JSON.stringify(request),
    }),

  softDelete: (id: string) =>
    apiFetch<void>(`/api/circuits/${id}`, { method: 'DELETE' }),

  restore: (id: string) =>
    apiFetch<void>(`/api/circuits/${id}/restore`, { method: 'POST' }),

  permanentDelete: (id: string) =>
    apiFetch<void>(`/api/circuits/${id}/permanent`, { method: 'DELETE' }),
};

export const simulationApi = {
  simulate: (circuitId: string, request: SimulateRequest) =>
    apiFetch<SimulationResult>(`/api/circuits/${circuitId}/simulate`, {
      method: 'POST',
      body: JSON.stringify(request),
    }),

  getTruthTable: (circuitId: string) =>
    apiFetch<TruthTable>(`/api/circuits/${circuitId}/truth-table`),
};

export const exportApi = {
  pdfUrl: (circuitId: string) => `${API_BASE_URL}/api/circuits/${circuitId}/export/pdf`,
};

export const SIGNALR_HUB_URL = `${API_BASE_URL}/hubs/circuit`;