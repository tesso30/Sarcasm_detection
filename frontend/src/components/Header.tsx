import { motion } from 'framer-motion';
import { Brain, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

export const Header = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') !== 'false';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', String(newMode));
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <motion.header
      className="text-center py-12 px-4"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-center gap-3 mb-4">
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Brain className="w-12 h-12 text-primary" />
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-purple-400 bg-clip-text text-transparent">
          Sarcasm AI 😏
        </h1>
      </div>
      
      <p className="text-xl text-gray-300 mb-4 max-w-2xl mx-auto">
        Multilingual Sarcasm Detection powered by XLM-RoBERTa
      </p>
      
      <div className="flex items-center justify-center gap-4 flex-wrap">
        <motion.div
          className="px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full border border-primary/30 backdrop-blur-sm"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-sm font-semibold">
            F1: <span className="text-primary">81.73%</span> | Accuracy: <span className="text-secondary">83.93%</span>
          </span>
        </motion.div>
        
        <motion.button
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-blue-400" />
          )}
        </motion.button>
      </div>
    </motion.header>
  );
};
