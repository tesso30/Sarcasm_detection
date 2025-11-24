import { motion, AnimatePresence } from 'framer-motion';
import { Copy, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import type { PredictionResponse } from '../types';
import { ConfidenceBar } from './ConfidenceBar';
import { copyToClipboard } from '../utils/helpers';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

interface ResultsDisplayProps {
  result: PredictionResponse | null;
  onReset: () => void;
}

export const ResultsDisplay = ({ result, onReset }: ResultsDisplayProps) => {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const handleCopy = async () => {
    const resultText = `Text: "${result.text}"\nLabel: ${result.label}\nConfidence: ${result.confidence_percent}\nInterpretation: ${result.interpretation}`;
    const success = await copyToClipboard(resultText);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const chartData = result.probabilities
    ? [
        { name: 'Non-Sarcastic', value: result.probabilities.non_sarcastic * 100 },
        { name: 'Sarcastic', value: result.probabilities.sarcastic * 100 },
      ]
    : [];

  const COLORS = ['#10b981', '#ef4444'];

  return (
    <AnimatePresence>
      <motion.div
        className="max-w-4xl mx-auto px-4 mt-8"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl border border-white/10">
          {/* Header with Copy Button */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">Analysis Results</h3>
            <div className="flex gap-2">
              <motion.button
                onClick={onReset}
                className="flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg transition-colors border border-primary/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RefreshCw className="w-4 h-4" />
                <span className="text-sm">Analyze Another</span>
              </motion.button>
              <motion.button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span className="text-sm">Copy</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Main Result Card */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Column: Label and Emoji */}
            <div className="flex flex-col items-center justify-center space-y-4 p-6 bg-gray-900/50 rounded-xl">
              <motion.div
                className="text-8xl"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                {result.is_sarcastic ? '😏' : '😐'}
              </motion.div>
              
              <motion.div
                className={`px-6 py-3 rounded-full font-bold text-xl ${
                  result.is_sarcastic
                    ? 'bg-gradient-to-r from-orange-500/20 to-danger/20 text-danger border border-danger/30'
                    : 'bg-gradient-to-r from-green-500/20 to-success/20 text-success border border-success/30'
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {result.label}
              </motion.div>
            </div>

            {/* Right Column: Confidence */}
            <div className="flex flex-col justify-center space-y-4">
              <ConfidenceBar
                confidence={result.confidence}
                isSarcastic={result.is_sarcastic}
              />

              {/* Probability Chart */}
              {result.probabilities && (
                <div className="mt-4">
                  <h4 className="text-sm text-gray-400 mb-2">Probability Distribution</h4>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                          outerRadius={60}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {chartData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Interpretation */}
          {result.interpretation && (
            <motion.div
              className="mt-6 p-5 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-primary mb-1">Interpretation</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {result.interpretation}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Input Text Display */}
          <motion.div
            className="mt-6 p-4 bg-gray-900/50 rounded-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h4 className="text-sm text-gray-400 mb-2">Analyzed Text</h4>
            <p className="text-gray-200 italic">"{result.text}"</p>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
