
import { Severity } from './types';

export const SEVERITY_COLORS: Record<Severity, string> = {
  [Severity.Critical]: 'bg-red-500/20 text-red-400 border-red-500/30',
  [Severity.High]: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  [Severity.Medium]: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  [Severity.Low]: 'bg-green-500/20 text-green-400 border-green-500/30',
  [Severity.Info]: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

export const SEVERITY_CHART_COLORS: Record<Severity, string> = {
  [Severity.Critical]: '#EF4444', // red-500
  [Severity.High]: '#F97316', // orange-500
  [Severity.Medium]: '#EAB308', // yellow-500
  [Severity.Low]: '#22C55E', // green-500
  [Severity.Info]: '#3B82F6', // blue-500
};
