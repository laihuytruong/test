import { DataResponse } from "src/types/response";
import { parse } from 'csv-parse/sync';
import * as XLSX from 'xlsx';

export function toBuffer(raw: unknown): Buffer {
  if (Buffer.isBuffer(raw)) return raw;
  if (raw instanceof Uint8Array) return Buffer.from(raw);
  if (raw instanceof ArrayBuffer) return Buffer.from(new Uint8Array(raw));
  if (typeof raw === 'string') return Buffer.from(raw, 'utf8');

  if (raw && typeof raw === 'object' && 'data' in (raw as any)) {
    return toBuffer((raw as any).data);
  }

  throw new Error('Unsupported file content type');
}

export function isXlsxFile(buffer: Buffer): boolean {
  return buffer.length >= 2 && buffer[0] === 0x50 && buffer[1] === 0x4b;
}

export function isCsvFile(text: string): boolean {
  return text.includes(',') && text.includes('\n');
}

export function parseCsvToData(text: string): DataResponse {
  const rows = parse(text, {
    bom: true,
    relax_column_count: true,
    relax_quotes: true,
    skip_empty_lines: true,
  }) as Array<Array<string>>;

  if (rows.length < 2) {
    return { data: [] };
  }

  const header = (rows[0] ?? []).map((v) => String(v ?? '').trim()).filter((v) => v.length > 0);
  if (header.length < 2) {
    return { data: [] };
  }

  const dataRows = rows.slice(1);
  const data = dataRows
    .filter((r) => r.some((c) => String(c ?? '').trim().length > 0))
    .map((r) => {
      const obj: Record<string, string> = {};
      for (let i = 0; i < header.length; i++) {
        obj[header[i]] = String(r[i] ?? '').trim();
      }
      return obj;
    });

  return { data };
}

export function parseExcelToData(buffer: Buffer): DataResponse {
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  const firstSheetName = workbook.SheetNames[0];
  const ws = workbook.Sheets[firstSheetName];

  const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' }) as Array<Array<unknown>>;
  if (rows.length < 2) return { data: [] };

  const header = (rows[0] ?? []).map((v) => String(v ?? '').trim()).filter((v) => v.length > 0);
  if (header.length < 2) return { data: [] };

  const dataRows = rows.slice(1);
  const data = dataRows
    .filter((r) => r.some((c) => String(c ?? '').trim().length > 0))
    .map((r) => {
      const obj: Record<string, string> = {};
      for (let i = 0; i < header.length; i++) {
        obj[header[i]] = String(r[i] ?? '').trim();
      }
      return obj;
    });

  return { data };
}