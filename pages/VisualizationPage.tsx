import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Sector } from 'recharts';
import { motion } from 'framer-motion';
import { mockScanResult } from '../data/mockData';
import { Severity } from '../types';
import { SEVERITY_CHART_COLORS } from '../constants';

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

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-brand-surface/80 backdrop-blur-sm p-2 border border-gray-700 rounded-md shadow-lg">
          <p className="label font-semibold">{`${label}`}</p>
          <p className="intro text-brand-accent-blue">{`${payload[0].name}: ${payload[0].value}`}</p>
        </div>
      );
    }
  
    return null;
  };

export const VisualizationPage: React.FC = () => {
    const data = mockScanResult;

    const severityData = useMemo(() => [
        { name: 'Critical', count: data.summary.critical, fill: SEVERITY_CHART_COLORS.Critical },
        { name: 'High', count: data.summary.high, fill: SEVERITY_CHART_COLORS.High },
        { name: 'Medium', count: data.summary.medium, fill: SEVERITY_CHART_COLORS.Medium },
        { name: 'Low', count: data.summary.low, fill: SEVERITY_CHART_COLORS.Low },
    ], [data]);

    const assetData = useMemo(() => {
        const counts = data.vulnerabilities.reduce((acc, vuln) => {
            acc[vuln.asset] = (acc[vuln.asset] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [data]);
    
    const PIE_COLORS = ['#00E0FF', '#00FF9C', '#3B82F6', '#F97316', '#EAB308'];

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
                <h1 className="text-3xl font-bold text-white">Visualizations</h1>
                <p className="text-brand-muted">An interactive overview of the security landscape.</p>
            </header>

            <motion.div 
                 initial="hidden"
                 animate="visible"
                 variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div variants={itemVariants} className="bg-brand-surface rounded-lg border border-gray-700/50 p-6 shadow-lg min-h-[400px]">
                    <h3 className="text-xl font-semibold mb-4">Vulnerabilities by Severity</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={severityData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                            <XAxis dataKey="name" stroke="#A0AEC0" />
                            <YAxis stroke="#A0AEC0" />
                            <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(0, 224, 255, 0.1)'}} />
                            <Bar dataKey="count" name="Count" fill="#00E0FF" barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
                <motion.div variants={itemVariants} className="bg-brand-surface rounded-lg border border-gray-700/50 p-6 shadow-lg min-h-[400px]">
                    <h3 className="text-xl font-semibold mb-4">Vulnerability Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={data.trendData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                            <XAxis dataKey="date" stroke="#A0AEC0" />
                            <YAxis stroke="#A0AEC0" />
                            <Tooltip content={<CustomTooltip />} cursor={{stroke: 'rgba(0, 224, 255, 0.5)', strokeWidth: 1}}/>
                            <Line type="monotone" dataKey="count" name="Vulnerabilities" stroke="#00FF9C" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>
            </motion.div>

            <motion.div 
                 initial="hidden"
                 animate="visible"
                 variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
                 className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-brand-surface rounded-lg border border-gray-700/50 p-6 shadow-lg min-h-[400px]">
                    <h3 className="text-xl font-semibold mb-4">Affected Assets</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={assetData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                {assetData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>
                <motion.div variants={itemVariants} className="lg:col-span-3 bg-brand-surface rounded-lg border border-gray-700/50 p-6 shadow-lg min-h-[400px]">
                    <h3 className="text-xl font-semibold mb-4">Attack Surface Map (Demo)</h3>
                    <p className="text-sm text-brand-muted mb-4">A visual representation of hosts and their open ports.</p>
                     <svg width="100%" height="300" viewBox="0 0 500 300">
                        {data.attackSurface.edges.map((edge, i) => {
                            const sourceNode = data.attackSurface.nodes.find(n => n.id === edge.source);
                            const targetNode = data.attackSurface.nodes.find(n => n.id === edge.target);
                            // Dummy positions for visualization
                            const sourcePos = { x: 50 + (i * 80) % 400, y: 50 };
                            const targetPos = { x: 70 + (i * 80) % 400, y: 150 };
                            return <line key={i} x1={sourcePos.x} y1={sourcePos.y} x2={targetPos.x} y2={targetPos.y} stroke="#4A5568" strokeWidth="1"/>
                        })}
                        {data.attackSurface.nodes.map((node, i) => {
                             // Dummy positions for visualization
                            const pos = node.type === 'host' ? { x: 50 + (i * 80) % 400, y: 50 } : { x: 70 + (i * 80) % 400, y: 150 };
                            return (
                                <g key={node.id}>
                                    <circle cx={pos.x} cy={pos.y} r={node.type === 'host' ? 15 : 10} fill={node.type === 'host' ? '#00E0FF' : '#00FF9C'} />
                                    <text x={pos.x} y={pos.y + (node.type === 'host' ? 25 : 20)} fill="#A0AEC0" textAnchor="middle" fontSize="10">{node.id}</text>
                                </g>
                            )
                        })}
                    </svg>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};