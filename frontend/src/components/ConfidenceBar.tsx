import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ConfidenceBarProps {
  confidence: number;
  isSarcastic: boolean;
}

export const ConfidenceBar = ({ confidence, isSarcastic }: ConfidenceBarProps) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayValue(confidence * 100);
    }, 100);
    return () => clearTimeout(timer);
  }, [confidence]);

  const barColor = isSarcastic ? 'bg-gradient-to-r from-orange-500 to-danger' : 'bg-gradient-to-r from-green-400 to-success';

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-400">Confidence</span>
        <motion.span 
          className="text-lg font-bold font-mono"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
        >
          {displayValue.toFixed(2)}%
        </motion.span>
      </div>
      <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${barColor} rounded-full shadow-lg`}
          initial={{ width: 0 }}
          animate={{ width: `${displayValue}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};
