import React from 'react';
import { motion, Variants } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  variants?: Variants;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, variants }) => {
  return (
    <motion.div 
      className="bg-brand-surface border border-gray-700/50 rounded-lg p-5 shadow-lg transition-shadow duration-300 hover:shadow-glow-blue hover:border-brand-accent-blue/50"
      variants={variants}
      whileHover={{ y: -5, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-brand-muted">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`p-3 rounded-full bg-gray-800 ${color}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};