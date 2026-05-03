import { stringify } from 'csv-stringify/browser/esm/sync';

interface CsvField {
  field: string;
  label: string;
}

export function toCSV(rows: object[], fields: CsvField[]): string {
  return stringify(rows as Record<string, unknown>[], {
    header: true,
    columns: fields.map((field) => ({ key: field.field, header: field.label })),
  });
}

export function downloadFile(
  content: string,
  filename: string,
  mimeType: string = 'text/csv;charset=utf-8',
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
