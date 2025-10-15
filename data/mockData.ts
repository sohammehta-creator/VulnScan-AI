
import { ScanResult, Severity } from '../types';

export const mockScanResult: ScanResult = {
  target: '192.168.1.101',
  status: 'Completed',
  summary: {
    total: 10,
    critical: 2,
    high: 3,
    medium: 4,
    low: 1,
    info: 0,
  },
  vulnerabilities: [
    {
      id: 'vuln-001',
      name: 'Apache Struts2 S2-016 RCE',
      severity: Severity.Critical,
      cveId: 'CVE-2013-2251',
      status: 'Open',
      cvss: 9.8,
      asset: 'web-server-01',
      port: 8080,
      timestamp: '2023-10-27T10:00:00Z',
      remediation: 'Upgrade Apache Struts to version 2.3.15.1 or later.'
    },
    {
      id: 'vuln-002',
      name: 'OpenSSH User Enumeration',
      severity: Severity.High,
      cveId: 'CVE-2018-15473',
      status: 'Open',
      cvss: 7.5,
      asset: 'bastion-host',
      port: 22,
      timestamp: '2023-10-27T10:01:00Z',
      remediation: 'Upgrade OpenSSH to version 7.7 or later.'
    },
    {
      id: 'vuln-003',
      name: 'Heartbleed OpenSSL Vulnerability',
      severity: Severity.Critical,
      cveId: 'CVE-2014-0160',
      status: 'Open',
      cvss: 9.8,
      asset: 'vpn-gateway',
      port: 443,
      timestamp: '2023-10-27T10:02:00Z',
      remediation: 'Upgrade OpenSSL to version 1.0.1g or later.'
    },
    {
      id: 'vuln-004',
      name: 'SMBv1 Remote Code Execution',
      severity: Severity.High,
      cveId: 'CVE-2017-0144',
      status: 'Open',
      cvss: 8.1,
      asset: 'file-server-01',
      port: 445,
      timestamp: '2023-10-27T10:03:00Z',
      remediation: 'Disable SMBv1 and install security update MS17-010.'
    },
    {
      id: 'vuln-005',
      name: 'SSL/TLS POODLE Attack',
      severity: Severity.Medium,
      cveId: 'CVE-2014-3566',
      status: 'Open',
      cvss: 4.3,
      asset: 'web-server-01',
      port: 443,
      timestamp: '2023-10-27T10:04:00Z',
      remediation: 'Disable SSLv3 support on server configurations.'
    },
    {
        id: 'vuln-006',
        name: 'JQuery XSS Vulnerability',
        severity: Severity.Medium,
        cveId: 'CVE-2020-11022',
        status: 'Open',
        cvss: 6.1,
        asset: 'web-server-01',
        port: 80,
        timestamp: '2023-10-27T10:05:00Z',
        remediation: 'Upgrade JQuery to version 3.5.0 or later.'
      },
      {
        id: 'vuln-007',
        name: 'Missing HTTP Strict Transport Security',
        severity: Severity.Medium,
        cveId: 'N/A',
        status: 'Open',
        cvss: 5.3,
        asset: 'vpn-gateway',
        port: 443,
        timestamp: '2023-10-27T10:06:00Z',
        remediation: 'Implement HSTS header in web server configuration.'
      },
      {
        id: 'vuln-008',
        name: 'Directory Traversal in Web Server',
        severity: Severity.High,
        cveId: 'CVE-2021-41773',
        status: 'Open',
        cvss: 7.5,
        asset: 'web-server-01',
        port: 80,
        timestamp: '2023-10-27T10:07:00Z',
        remediation: 'Apply patches for Apache HTTP Server 2.4.49/2.4.50.'
      },
      {
        id: 'vuln-009',
        name: 'Weak SSL/TLS Ciphers',
        severity: Severity.Low,
        cveId: 'N/A',
        status: 'Open',
        cvss: 3.7,
        asset: 'vpn-gateway',
        port: 443,
        timestamp: '2023-10-27T10:08:00Z',
        remediation: 'Disable weak cipher suites and enable strong ones like AES-256-GCM.'
      },
      {
        id: 'vuln-010',
        name: 'Microsoft IIS Tilde Character Enumeration',
        severity: Severity.Medium,
        cveId: 'CVE-1999-0071',
        status: 'Closed',
        cvss: 5.0,
        asset: 'legacy-web-app',
        port: 80,
        timestamp: '2023-10-27T10:09:00Z',
        remediation: 'Apply registry fix to disable short name generation.'
      }
  ],
  attackSurface: {
    nodes: [
        { id: '192.168.1.101', type: 'host' },
        { id: 'web-server-01', type: 'host' },
        { id: 'bastion-host', type: 'host' },
        { id: 'vpn-gateway', type: 'host' },
        { id: 'file-server-01', type: 'host' },
        { id: 'Port 8080', type: 'service' },
        { id: 'Port 22', type: 'service' },
        { id: 'Port 443', type: 'service' },
        { id: 'Port 445', type: 'service' },
        { id: 'Port 80', type: 'service' },
    ],
    edges: [
        { source: '192.168.1.101', target: 'web-server-01', label: 'connects' },
        { source: 'web-server-01', target: 'Port 8080', label: 'exposes' },
        { source: 'web-server-01', target: 'Port 80', label: 'exposes' },
        { source: 'bastion-host', target: 'Port 22', label: 'exposes' },
        { source: 'vpn-gateway', target: 'Port 443', label: 'exposes' },
        { source: 'file-server-01', target: 'Port 445', label: 'exposes' },
    ]
  },
  trendData: [
    { date: '2023-08-01', count: 15 },
    { date: '2023-08-15', count: 12 },
    { date: '2023-09-01', count: 14 },
    { date: '2023-09-15', count: 11 },
    { date: '2023-10-01', count: 9 },
    { date: '2023-10-15', count: 12 },
    { date: '2023-10-27', count: 10 },
  ]
};
