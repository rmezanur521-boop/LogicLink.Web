import { useEffect, useState } from 'react';
import type { Gate, TruthTable } from '../../types/circuit.types';
import { exportApi, simulationApi } from '../../services/api';
import { buildTruthTableCsv, downloadCsv } from '../../utils/csvExport';

interface TruthTablePanelProps {
  circuitId: string;
  circuitName: string;
  gates: Gate[];
  wires: unknown[];
  collaboratorCount: number;
  isConnected: boolean;
}

export default function TruthTablePanel({
  circuitId,
  circuitName,
  gates,
  wires,
  collaboratorCount,
  isConnected,
}: TruthTablePanelProps) {
  const [table, setTable] = useState<TruthTable | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(fetchTruthTable, 500);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gates, wires]);

  async function fetchTruthTable() {
    try {
      setIsLoading(true);
      setErrorMessage('');
      const result = await simulationApi.getTruthTable(circuitId);
      setTable(result);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not generate truth table.');
      setTable(null);
    } finally {
      setIsLoading(false);
    }
  }

  function handleExportCsv() {
    if (!table) return;
    const csv = buildTruthTableCsv(table);
    downloadCsv(`${circuitName.replace(/\s+/g, '-').toLowerCase()}-truth-table.csv`, csv);
  }

  const currentInputValues = table
    ? table.inputLabels.map((label) => {
        const gate = gates.find((g) => g.type === 'Input' && g.label === label);
        return gate?.inputValue ?? false;
      })
    : [];

  function isCurrentRow(rowInputs: boolean[]): boolean {
    if (currentInputValues.length !== rowInputs.length) return false;
    return rowInputs.every((value, index) => value === currentInputValues[index]);
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 overflow-y-auto px-10 py-8">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-ink">Truth table</h1>
              <p className="mt-1 text-sm text-muted">Generated automatically from the current circuit</p>
            </div>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={!table}
              className="rounded-md border border-borderLight px-4 py-1.5 text-sm text-muted hover:text-ink disabled:opacity-50"
            >
              Export CSV
            </button>
          </div>

          {isLoading && <p className="mt-8 text-sm text-muted">Generating truth table...</p>}

          {errorMessage && (
            <p className="mt-8 rounded-md border border-copper bg-copper/10 px-4 py-3 text-sm text-copperBright">
              {errorMessage}
            </p>
          )}

          {!isLoading && !errorMessage && table && table.inputLabels.length === 0 && (
            <p className="mt-8 text-sm text-muted">Add at least one Input gate to generate a truth table.</p>
          )}

          {!isLoading && !errorMessage && table && table.inputLabels.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-10">
              <table className="border-collapse overflow-hidden rounded-md border border-border">
                <thead>
                  <tr className="bg-panel2">
                    {table.inputLabels.map((label) => (
                      <th
                        key={`in-${label}`}
                        className="border-r border-border px-6 py-3 font-mono text-sm font-bold text-copper"
                      >
                        {label}
                      </th>
                    ))}
                    {table.outputLabels.map((label) => (
                      <th
                        key={`out-${label}`}
                        className="border-r border-border px-6 py-3 font-mono text-sm font-bold text-teal last:border-r-0"
                      >
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, rowIndex) => {
                    const active = isCurrentRow(row.inputs);
                    return (
                      <tr
                        key={rowIndex}
                        className={
                          active
                            ? 'border-t border-teal bg-teal/10'
                            : rowIndex % 2 === 0
                              ? 'border-t border-border bg-panel'
                              : 'border-t border-border bg-[#131F1A]'
                        }
                      >
                        {row.inputs.map((value, cellIndex) => (
                          <td
                            key={`in-cell-${cellIndex}`}
                            className={`border-r border-border px-6 py-2.5 text-center font-mono text-sm ${
                              active ? 'font-bold text-ink' : 'text-ink'
                            }`}
                          >
                            {value ? '1' : '0'}
                          </td>
                        ))}
                        {row.outputs.map((value, cellIndex) => (
                          <td
                            key={`out-cell-${cellIndex}`}
                            className={`border-r border-border px-6 py-2.5 text-center font-mono text-sm last:border-r-0 ${
                              active ? 'font-bold text-teal' : value ? 'text-teal' : 'text-ink'
                            }`}
                          >
                            {value ? '1' : '0'}
                          </td>
                        ))}
                        {active && (
                          <td className="px-3 font-mono text-[10px] text-teal">&larr; current inputs</td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="w-72 shrink-0">
                <div className="rounded-lg border border-border bg-panel p-5">
                  <p className="font-mono text-xs tracking-[0.2em] text-muted">SUMMARY</p>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-ink">Total inputs</span>
                    <span className="font-mono font-bold text-ink">{table.inputLabels.length}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-ink">Total outputs</span>
                    <span className="font-mono font-bold text-ink">{table.outputLabels.length}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-ink">Total rows</span>
                    <span className="font-mono font-bold text-ink">{table.rows.length}</span>
                  </div>
                </div>

                <a
                  href={exportApi.pdfUrl(circuitId)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 block rounded-md border border-teal py-3 text-center font-mono text-sm font-bold text-teal hover:bg-teal/10"
                >
                  Export circuit as PDF
                </a>
              </div>
            </div>
          )}

          {!isLoading && !errorMessage && table && table.rows.length > 0 && (
            <div className="mt-8 flex items-center gap-2 rounded-md border border-teal bg-panel px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-teal" />
              <p className="text-sm text-ink">This table updates automatically whenever the circuit changes.</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border px-6 py-2.5">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-teal' : 'bg-copper'}`} />
          <p className="text-xs text-muted">
            {isConnected ? 'Connected' : 'Connecting'} &middot; {collaboratorCount} collaborator
            {collaboratorCount === 1 ? '' : 's'}
          </p>
        </div>
      </div>
    </div>
  );
}