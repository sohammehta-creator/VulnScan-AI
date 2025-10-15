
import React from 'react';
import { Severity } from '../types';
import { SEVERITY_COLORS } from '../constants';

interface SeverityBadgeProps {
  severity: Severity;
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity }) => {
  const colorClass = SEVERITY_COLORS[severity] || 'bg-gray-500/20 text-gray-400';
  
  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block border ${colorClass}`}>
      {severity}
    </span>
  );
};
