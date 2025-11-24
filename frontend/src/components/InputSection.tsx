import { motion } from 'framer-motion';
import { Send, Trash2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface InputSectionProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export const InputSection = ({ onAnalyze, isLoading }: InputSectionProps) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = () => {
    if (text.trim() && !isLoading) {
      onAnalyze(text);
    }
  };

  const handleClear = () => {
    setText('');
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <motion.div
      className="max-w-4xl mx-auto px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl border border-white/10">
        <div className="space-y-4">
          {/* Textarea */}
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type or paste your text here... (English or Hindi)"
              className="w-full h-40 px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all"
              disabled={isLoading}
            />
            <div className="absolute bottom-3 right-3 text-xs text-gray-500">
              {text.length} characters
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <motion.button
              onClick={handleSubmit}
              disabled={!text.trim() || isLoading}
              className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 disabled:from-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-primary/50 flex items-center justify-center gap-2"
              whileHover={{ scale: text.trim() && !isLoading ? 1.02 : 1 }}
              whileTap={{ scale: text.trim() && !isLoading ? 0.98 : 1 }}
            >
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Analyze Sarcasm</span>
                </>
              )}
            </motion.button>

            <motion.button
              onClick={handleClear}
              disabled={!text || isLoading}
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:cursor-not-allowed text-gray-300 rounded-xl transition-all flex items-center gap-2"
              whileHover={{ scale: text && !isLoading ? 1.05 : 1 }}
              whileTap={{ scale: text && !isLoading ? 0.95 : 1 }}
            >
              <Trash2 className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Keyboard Shortcut Hint */}
          <p className="text-xs text-gray-500 text-center">
            Press <kbd className="px-2 py-1 bg-gray-800 rounded text-gray-400">Ctrl/Cmd + Enter</kbd> to analyze
          </p>
        </div>
      </div>
    </motion.div>
  );
};
