import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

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


const BackgroundAnimation = () => (
  <div className="absolute inset-0 z-0 overflow-hidden">
    <div className="absolute inset-0 bg-brand-dark opacity-50"></div>
    <div className="absolute h-full w-full bg-[radial-gradient(#00E0FF_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
  </div>
);

export const HomePage: React.FC = () => {
  return (
    <motion.div 
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="min-h-screen flex items-center justify-center text-center p-4 relative"
    >
      <BackgroundAnimation />
      <div className="z-10 flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-accent-green to-brand-accent-blue">
          Automate. Analyze. Secure.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-4 max-w-2xl text-lg md:text-xl text-brand-muted">
          AI-powered vulnerability scanning & reporting for modern networks.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Link
            to="/dashboard"
            className="px-8 py-3 bg-brand-accent-blue text-brand-dark font-semibold rounded-lg shadow-lg shadow-brand-accent-blue/20 hover:scale-105 transform transition-all duration-300"
          >
            Start Scan
          </Link>
          <Link
            to="/visualization"
            className="px-8 py-3 bg-transparent border-2 border-brand-accent-green text-brand-accent-green font-semibold rounded-lg shadow-lg shadow-brand-accent-green/20 hover:scale-105 hover:bg-brand-accent-green/10 transform transition-all duration-300"
          >
            View Demo
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};