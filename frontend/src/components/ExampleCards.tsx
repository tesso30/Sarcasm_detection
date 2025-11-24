import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { ExampleText } from '../types';

interface ExampleCardsProps {
  onSelectExample: (text: string) => void;
}

const examples: ExampleText[] = [
  {
    id: 1,
    text: "Wow, that is so interesting.",
    language: "English",
    expectedLabel: "Sarcastic",
  },
  {
    id: 2,
    text: "The weather is beautiful today",
    language: "English",
    expectedLabel: "Non-Sarcastic",
  },
  {
    id: 3,
    text: "Nice work, genius.",
    language: "English",
    expectedLabel: "Sarcastic",
  },
  {
    id: 4,
    text: "This is genuinely helpful, thank you!",
    language: "English",
    expectedLabel: "Non-Sarcastic",
  },
  {
    id: 5,
    text: "What a surprise.",
    language: "English",
    expectedLabel: "Sarcastic",
  },
  {
    id: 6,
    text: "यह बहुत अच्छी फिल्म थी",
    language: "Hindi",
    expectedLabel: "Non-Sarcastic",
  },
];

export const ExampleCards = ({ onSelectExample }: ExampleCardsProps) => {
  return (
    <motion.div
      className="max-w-6xl mx-auto px-4 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
    >
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Try These Examples
          </h2>
        </div>
        <p className="text-gray-400">Click any example to analyze it instantly</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {examples.map((example, index) => (
          <motion.button
            key={example.id}
            onClick={() => onSelectExample(example.text)}
            className="group relative bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 hover:border-primary/50 rounded-xl p-5 text-left transition-all overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-secondary/0 group-hover:from-primary/10 group-hover:to-secondary/10 transition-all duration-300" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-gray-800 text-gray-300">
                  {example.language}
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${example.expectedLabel === 'Sarcastic'
                    ? 'bg-orange-500/20 text-orange-400'
                    : 'bg-green-500/20 text-green-400'
                    }`}
                >
                  {example.expectedLabel}
                </span>
              </div>

              <p className="text-gray-200 text-sm leading-relaxed line-clamp-3">
                "{example.text}"
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};
