// FIX: Create types used throughout the application.
export enum Severity {
  Critical = 'Critical',
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
  Info = 'Info',
}

export interface Vulnerability {
  id: string;
  name: string;
  severity: Severity;
  cveId: string;
  status: 'Open' | 'Closed';
  cvss: number;
  asset: string;
  port: number;
  timestamp: string;
  remediation: string;
}

export interface ScanSummary {
  total: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  info: number;
}

export interface AttackSurfaceNode {
    id: string;
    type: 'host' | 'service';
}

export interface AttackSurfaceEdge {
    source: string;
    target: string;
    label: string;
}

export interface AttackSurface {
    nodes: AttackSurfaceNode[];
    edges: AttackSurfaceEdge[];
}

export interface TrendDataPoint {
    date: string;
    count: number;
}

export interface ScanResult {
  target: string;
  status: string;
  summary: ScanSummary;
  vulnerabilities: Vulnerability[];
  attackSurface: AttackSurface;
  trendData: TrendDataPoint[];
}

export interface ChatMessage {
    id: number;
    sender: 'user' | 'ai';
    text: string;
    isLoading?: boolean;
}
