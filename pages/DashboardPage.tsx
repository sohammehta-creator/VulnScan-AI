import React from 'react';
import { motion } from 'framer-motion';
import { mockScanResult } from '../data/mockData';
import { StatCard } from '../components/StatCard';
import { VulnerabilityTable } from '../components/VulnerabilityTable';
import { ScanHistoryTable } from '../components/ScanHistoryTable';
import { ShieldIcon } from '../components/icons/IconComponents';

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

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
}


export const DashboardPage: React.FC = () => {
  const { summary, vulnerabilities, target, status } = mockScanResult;

  const summaryCards = [
    { title: 'Critical', value: summary.critical, icon: <ShieldIcon className="w-6 h-6" />, color: 'text-red-400' },
    { title: 'High', value: summary.high, icon: <ShieldIcon className="w-6 h-6" />, color: 'text-orange-400' },
    { title: 'Medium', value: summary.medium, icon: <ShieldIcon className="w-6 h-6" />, color: 'text-yellow-400' },
    { title: 'Low', value: summary.low, icon: <ShieldIcon className="w-6 h-6" />, color: 'text-green-400' },
  ];

  return (
    <motion.div 
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="p-4 sm:p-6 space-y-6"
    >
      <header>
        <h1 className="text-3xl font-bold text-white">Scan Dashboard</h1>
        <p className="text-brand-muted">
          Showing results for target: <span className="font-mono text-white">{target}</span> | Status: <span className={`font-semibold ${status === 'Completed' ? 'text-green-400' : 'text-yellow-400'}`}>{status}</span>
        </p>
      </header>
      
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {summaryCards.map(card => (
          <StatCard key={card.title} {...card} variants={itemVariants}/>
        ))}
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="xl:col-span-2" variants={itemVariants}>
            <VulnerabilityTable vulnerabilities={vulnerabilities} />
        </motion.div>
        <motion.div variants={itemVariants}>
            <ScanHistoryTable />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};