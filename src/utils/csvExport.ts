import type { TruthTable } from '../types/circuit.types';

export function buildTruthTableCsv(table: TruthTable): string {
  const header = [...table.inputLabels, ...table.outputLabels].join(',');

  const rows = table.rows.map((row) => {
    const inputCells = row.inputs.map((value) => (value ? '1' : '0'));
    const outputCells = row.outputs.map((value) => (value ? '1' : '0'));
    return [...inputCells, ...outputCells].join(',');
  });

  return [header, ...rows].join('\n');
}

export function downloadCsv(filename: string, csvContent: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}