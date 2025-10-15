// FIX: Create the ScanHistoryTable component.
import React from 'react';

const scanHistory = [
  { id: 'scan-001', target: '192.168.1.101', date: '2023-10-27', status: 'Completed', critical: 2, high: 3 },
  { id: 'scan-002', target: '10.0.0.5', date: '2023-10-20', status: 'Completed', critical: 1, high: 1 },
  { id: 'scan-003', target: 'corp-web-app.com', date: '2023-10-15', status: 'Failed', critical: 0, high: 0 },
  { id: 'scan-004', target: '192.168.1.101', date: '2023-10-10', status: 'Completed', critical: 3, high: 5 },
  { id: 'scan-005', target: 'dmz-server', date: '2023-10-01', status: 'Completed', critical: 0, high: 2 },
];

export const ScanHistoryTable: React.FC = () => {
  return (
    <div className="bg-brand-surface rounded-lg border border-gray-700/50 shadow-lg p-4 sm:p-6 h-full">
      <h3 className="text-xl font-semibold text-white mb-4">Scan History</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-gray-700">
            <tr>
              <th className="p-3 text-sm font-semibold text-brand-muted">Target</th>
              <th className="p-3 text-sm font-semibold text-brand-muted">Date</th>
              <th className="p-3 text-sm font-semibold text-brand-muted">Status</th>
            </tr>
          </thead>
          <tbody>
            {scanHistory.map(scan => (
              <tr key={scan.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="p-3 text-white font-mono text-sm truncate">{scan.target}</td>
                <td className="p-3 text-brand-muted text-sm">{scan.date}</td>
                <td className="p-3 text-sm">
                  <span className={`${scan.status === 'Completed' ? 'text-green-400' : 'text-red-400'}`}>
                    {scan.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
