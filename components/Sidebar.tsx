import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, DashboardIcon, ChartIcon, ReportIcon, InfoIcon, ShieldIcon, XIcon } from './icons/IconComponents';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const navItems = [
  { to: '/', text: 'Home', icon: <HomeIcon className="w-5 h-5" /> },
  { to: '/dashboard', text: 'Scan Dashboard', icon: <DashboardIcon className="w-5 h-5" /> },
  { to: '/visualization', text: 'Visualization', icon: <ChartIcon className="w-5 h-5" /> },
  { to: '/report', text: 'Report', icon: <ReportIcon className="w-5 h-5" /> },
  { to: '/about', text: 'About', icon: <InfoIcon className="w-5 h-5" /> },
];

const NavItem: React.FC<{ to: string, children: React.ReactNode }> = ({ to, children }) => (
  <NavLink
    to={to}
    end
    className={({ isActive }) =>
      `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-brand-accent-blue/10 text-brand-accent-blue'
          : 'text-brand-muted hover:bg-gray-700/50 hover:text-white'
      }`
    }
  >
    {children}
  </NavLink>
);

const sidebarVariants = {
    open: {
        x: 0,
        transition: { type: 'spring', stiffness: 300, damping: 30 }
    },
    closed: {
        x: '-100%',
        transition: { type: 'spring', stiffness: 300, damping: 30 }
    }
}

const overlayVariants = {
    open: { opacity: 1 },
    closed: { opacity: 0 }
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  return (
    <>
      <AnimatePresence>
        {isOpen && <motion.div 
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={() => setIsOpen(false)} 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />}
      </AnimatePresence>
      {/* FIX: Removed duplicate 'variants' prop which caused a JSX error.
          The inline 'variants' is kept as it uses the 'custom' prop for responsive animation.
          Also removed the redundant top-level 'transition' prop. */}
      <motion.aside 
        className={`fixed top-0 left-0 h-full w-64 bg-brand-surface border-r border-gray-800/50 p-4 z-40`}
        initial={false}
        animate={isOpen ? "open" : "closed"}
        // Custom logic for different animations based on screen size
        custom={{ isLargeScreen: window.innerWidth >= 1024 }}
        variants={{
            open: (custom) => ({
              x: 0,
              transition: { type: 'spring', stiffness: 300, damping: 30 }
            }),
            closed: (custom) => ({
              x: custom.isLargeScreen ? 0 : '-100%',
              transition: { type: 'spring', stiffness: 300, damping: 30 }
            }),
          }}
        >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <ShieldIcon className="w-8 h-8 text-brand-accent-green" />
            <span className="text-xl font-bold text-white">VulnScan AI</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-brand-muted hover:text-white">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="flex flex-col space-y-2">
          {navItems.map(item => (
            <NavItem key={item.to} to={item.to}>
              {item.icon}
              <span className="font-medium">{item.text}</span>
            </NavItem>
          ))}
        </nav>

        <div className="absolute bottom-4 text-center w-full left-0 px-4">
            <p className="text-xs text-brand-muted">&copy; 2024 VulnScan AI Hackathon</p>
        </div>
      </motion.aside>
    </>
  );
};