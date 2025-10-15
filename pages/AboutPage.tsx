import React from 'react';
import { GithubIcon, LinkedinIcon, ShieldIcon } from '../components/icons/IconComponents';
import { motion } from 'framer-motion';

const teamMembers = [
  { name: 'Alex Doe', role: 'Team Lead / Backend', github: '#', linkedin: '#' },
  { name: 'Jane Smith', role: 'Frontend / UI/UX', github: '#', linkedin: '#' },
  { name: 'Sam Wilson', role: 'Cybersecurity Analyst / AI', github: '#', linkedin: '#' },
];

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
        staggerChildren: 0.2,
      },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
};

const TeamMemberCard: React.FC<{ name: string; role: string; github: string; linkedin: string }> = ({ name, role, github, linkedin }) => (
  <motion.div 
    variants={itemVariants}
    className="bg-brand-surface border border-gray-700/50 rounded-lg p-6 text-center shadow-lg transition-all duration-300 hover:shadow-glow-green hover:border-brand-accent-green/50">
    <img src={`https://picsum.photos/seed/${name}/100`} alt={name} className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-brand-accent-green" />
    <h3 className="text-xl font-bold">{name}</h3>
    <p className="text-brand-accent-green">{role}</p>
    <div className="flex justify-center space-x-4 mt-4">
      <a href={github} target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-white"><GithubIcon /></a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-white"><LinkedinIcon /></a>
    </div>
  </motion.div>
);


export const AboutPage: React.FC = () => {
  return (
    <motion.div 
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="p-4 sm:p-6 space-y-8"
    >
      <header className="text-center">
        <ShieldIcon className="w-16 h-16 text-brand-accent-green mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-white">About VulnScan AI</h1>
        <p className="text-brand-muted max-w-2xl mx-auto mt-2">Our mission is to democratize cybersecurity by providing accessible, AI-driven tools for vulnerability assessment.</p>
      </header>

      <div className="bg-brand-surface rounded-lg border border-gray-700/50 p-6 shadow-lg">
        <h2 className="text-2xl font-semibold mb-4 text-center">Our Mission</h2>
        <p className="text-brand-muted text-center max-w-3xl mx-auto">
            In today's rapidly evolving digital landscape, staying ahead of security threats is paramount. VulnScan AI was born out of a hackathon project with a single goal: to make robust vulnerability scanning and analysis intuitive and efficient for everyone, from small businesses to large enterprises. We leverage the power of artificial intelligence to not only identify threats but also to provide clear, actionable insights, helping teams prioritize and remediate vulnerabilities faster than ever before.
        </p>
      </div>

      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-6">The Hackathon Team</h2>
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
            {teamMembers.map(member => <TeamMemberCard key={member.name} {...member} />)}
        </motion.div>
      </div>
    </motion.div>
  );
};