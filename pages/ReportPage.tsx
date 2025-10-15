import React from 'react';
import { motion } from 'framer-motion';
import { mockScanResult } from '../data/mockData';
import { SeverityBadge } from '../components/SeverityBadge';
import { DownloadIcon } from '../components/icons/IconComponents';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
};

// FIX: Add 'as const' to the 'type' property to ensure TypeScript infers it as a literal type,
// which is required by framer-motion's Transition type.
const pageTransition = {
    type: 'tween' as const,
    ease: 'anticipate',
    duration: 0.5,
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export const ReportPage: React.FC = () => {
    const { target, summary, vulnerabilities } = mockScanResult;

    const handleDownload = (type: 'PDF' | 'HTML') => {
        alert(`Simulating ${type} report download for ${target}.`);
    };

    return (
        <motion.div 
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="p-4 sm:p-6 space-y-6"
        >
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Scan Report</h1>
                    <p className="text-brand-muted">Summary of findings for target: <span className="text-white font-mono">{target}</span></p>
                </div>
                <div className="flex space-x-2">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleDownload('PDF')} className="flex items-center space-x-2 px-4 py-2 bg-brand-accent-blue text-brand-dark font-semibold rounded-lg">
                        <DownloadIcon className="w-5 h-5"/>
                        <span>PDF</span>
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleDownload('HTML')} className="flex items-center space-x-2 px-4 py-2 bg-brand-accent-green text-brand-dark font-semibold rounded-lg">
                        <DownloadIcon className="w-5 h-5"/>
                        <span>HTML</span>
                    </motion.button>
                </div>
            </header>

            <motion.div 
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
                className="space-y-6"
            >
                <motion.div variants={itemVariants} className="bg-brand-surface rounded-lg border border-gray-700/50 p-6 shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">Executive Summary</h2>
                    <p className="text-brand-muted mb-4">
                        The vulnerability assessment identified a total of <strong className="text-white">{summary.total}</strong> vulnerabilities, including <strong className="text-red-400">{summary.critical} critical</strong> and <strong className="text-orange-400">{summary.high} high</strong> severity findings. Immediate attention is required to address the critical vulnerabilities to mitigate significant security risks.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div className="p-4 bg-gray-800/50 rounded-lg">
                            <p className="text-3xl font-bold text-red-400">{summary.critical}</p>
                            <p className="text-sm text-brand-muted">Critical</p>
                        </div>
                        <div className="p-4 bg-gray-800/50 rounded-lg">
                            <p className="text-3xl font-bold text-orange-400">{summary.high}</p>
                            <p className="text-sm text-brand-muted">High</p>
                        </div>
                        <div className="p-4 bg-gray-800/50 rounded-lg">
                            <p className="text-3xl font-bold text-yellow-400">{summary.medium}</p>
                            <p className="text-sm text-brand-muted">Medium</p>
                        </div>
                        <div className="p-4 bg-gray-800/50 rounded-lg">
                            <p className="text-3xl font-bold text-green-400">{summary.low}</p>
                            <p className="text-sm text-brand-muted">Low</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-brand-surface rounded-lg border border-gray-700/50 p-6 shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4">Prioritized Recommendations</h2>
                    <div className="space-y-4">
                        {vulnerabilities.filter(v => v.severity === 'Critical' || v.severity === 'High').slice(0, 3).map(vuln => (
                            <div key={vuln.id} className="p-4 border border-gray-700 rounded-lg bg-gray-800/30">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-semibold text-lg">{vuln.name}</h3>
                                        <p className="text-sm text-brand-muted">CVSS: <strong className="text-white">{vuln.cvss}</strong> | Asset: <strong className="text-white">{vuln.asset}</strong></p>
                                    </div>
                                    <SeverityBadge severity={vuln.severity} />
                                </div>
                                <p className="mt-2 text-sm text-brand-muted"><strong>Recommendation:</strong> {vuln.remediation}</p>
                                <a href={`https://nvd.nist.gov/vuln/detail/${vuln.cveId}`} target="_blank" rel="noopener noreferrer" className="text-sm text-brand-accent-blue hover:underline mt-2 inline-block">
                                    View NIST Reference
                                </a>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};