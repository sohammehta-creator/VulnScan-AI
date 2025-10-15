import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareIcon, XIcon, SendIcon, ShieldIcon } from './icons/IconComponents';
import { ChatMessage, ScanResult } from '../types';
import { queryScanResults } from '../services/geminiService';

interface ChatbotProps {
    scanResult: ScanResult;
}

const exampleQueries = [
    "List all critical CVEs.",
    "Remediation for the OpenSSH vulnerability?",
    "How many high severity vulnerabilities are there?",
    "What are the open ports on 'web-server-01'?",
    "List vulnerabilities on 'vpn-gateway'.",
    "Show vulnerabilities with a CVSS score above 7.",
];

const chatbotVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
};

export const Chatbot: React.FC<ChatbotProps> = ({ scanResult }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
      if(isOpen) {
        setMessages([
          { id: Date.now(), sender: 'ai', text: "Hello! I'm VulnScan AI. How can I help you with the scan results today?" }
        ]);
      }
    }, [isOpen])

    const handleSend = async () => {
        if (input.trim() === '') return;

        const userMessage: ChatMessage = {
            id: Date.now(),
            sender: 'user',
            text: input,
        };
        
        const loadingMessage: ChatMessage = {
            id: Date.now() + 1,
            sender: 'ai',
            text: '',
            isLoading: true,
        };

        setMessages(prev => [...prev, userMessage, loadingMessage]);
        setInput('');

        const aiResponseText = await queryScanResults(input, scanResult);

        const aiMessage: ChatMessage = {
            id: Date.now() + 2,
            sender: 'ai',
            text: aiResponseText,
        };
        
        setMessages(prev => [...prev.slice(0, -1), aiMessage]);
    };

    const handleExampleQuery = (query: string) => {
        setInput(query);
    }

    return (
        <>
            <AnimatePresence>
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 bg-brand-accent-blue text-brand-dark p-4 rounded-full shadow-lg shadow-brand-accent-blue/30"
                    aria-label="Open Chatbot"
                >
                    <MessageSquareIcon className="w-8 h-8" />
                </motion.button>
            )}
            </AnimatePresence>
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        variants={chatbotVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        transition={{ type: 'spring', duration: 0.5 }}
                        className="fixed bottom-6 right-6 w-[90vw] max-w-md h-[70vh] max-h-[600px] bg-brand-surface rounded-lg shadow-2xl shadow-brand-dark flex flex-col border border-gray-700/50 z-50 origin-bottom-right"
                    >
                        <header className="flex items-center justify-between p-4 border-b border-gray-700">
                            <div className="flex items-center space-x-2">
                                <ShieldIcon className="w-6 h-6 text-brand-accent-green" />
                                <h3 className="font-bold text-lg">VulnScan AI Assistant</h3>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-brand-muted hover:text-white">
                                <XIcon className="w-6 h-6" />
                            </button>
                        </header>
                        
                        <main className="flex-1 p-4 overflow-y-auto space-y-4">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-brand-accent-green/20 flex items-center justify-center flex-shrink-0"><ShieldIcon className="w-5 h-5 text-brand-accent-green" /></div>}
                                    <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-brand-accent-blue text-brand-dark rounded-br-none' : 'bg-gray-700 text-white rounded-bl-none'}`}>
                                        {msg.isLoading ? (
                                            <div className="flex items-center space-x-1">
                                                <span className="w-2 h-2 bg-brand-muted rounded-full animate-pulse" style={{animationDelay: '0s'}}></span>
                                                <span className="w-2 h-2 bg-brand-muted rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></span>
                                                <span className="w-2 h-2 bg-brand-muted rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></span>
                                            </div>
                                        ) : (
                                            <p className="text-sm">{msg.text}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </main>

                        {messages.length <= 1 && (
                            <div className="px-4 pb-2">
                                <p className="text-xs text-brand-muted mb-2">Try asking:</p>
                                <div className="flex flex-wrap gap-2">
                                    {exampleQueries.map(q => (
                                        <button key={q} onClick={() => handleExampleQuery(q)} className="px-2 py-1 text-xs bg-gray-700 rounded-md hover:bg-gray-600 transition-colors text-brand-muted">
                                            "{q}"
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        <footer className="p-4 border-t border-gray-700">
                            <div className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask about vulnerabilities..."
                                    className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-brand-accent-blue focus:outline-none"
                                />
                                <button onClick={handleSend} className="bg-brand-accent-blue text-brand-dark p-2.5 rounded-lg hover:bg-cyan-300 transition-colors">
                                    <SendIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </footer>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};