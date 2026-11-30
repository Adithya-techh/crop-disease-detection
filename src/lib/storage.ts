import type { Language } from './i18n';

export interface DetectionResult {
  is_plant: boolean;
  crop: string;
  healthy: boolean;
  disease: string;
  scientific_name?: string;
  confidence: number;
  cause: string;
  symptoms: string;
  pesticide?: string;
  dosage?: string;
  organic_remedies: string[];
  prevention: string[];
}

export interface ScanRecord {
  id: string;
  userId: string;
  imageDataUrl: string;
  language: Language;
  result: DetectionResult;
  createdAt: string;
}

const SCANS_KEY = 'dd_scan_history_v1';

export function getUserScans(userId: string): ScanRecord[] {
  try {
    const raw = localStorage.getItem(SCANS_KEY);
    if (!raw) return [];
    const all = JSON.parse(raw) as ScanRecord[];
    return all
      .filter((item) => item.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch {
    return [];
  }
}

export function saveScanRecord(record: ScanRecord): void {
  try {
    const raw = localStorage.getItem(SCANS_KEY);
    const all: ScanRecord[] = raw ? JSON.parse(raw) : [];
    const next = [record, ...all].slice(0, 60);
    localStorage.setItem(SCANS_KEY, JSON.stringify(next));
  } catch {
    // Handle storage quota gracefully by trimming older records
    const raw = localStorage.getItem(SCANS_KEY);
    const all: ScanRecord[] = raw ? JSON.parse(raw) : [];
    const trimmed = [record, ...all.slice(0, 10)];
    localStorage.setItem(SCANS_KEY, JSON.stringify(trimmed));
  }
}

export function clearUserScans(userId: string): void {
  try {
    const raw = localStorage.getItem(SCANS_KEY);
    if (!raw) return;
    const all = JSON.parse(raw) as ScanRecord[];
    const remaining = all.filter((item) => item.userId !== userId);
    localStorage.setItem(SCANS_KEY, JSON.stringify(remaining));
  } catch {
    // ignore
  }
}
