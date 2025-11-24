import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Github, BookOpen, Code2 } from 'lucide-react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { ResultsDisplay } from './components/ResultsDisplay';
import { ExampleCards } from './components/ExampleCards';
import { analyzeSarcasm } from './services/api';
import { saveToHistory } from './utils/helpers';
import type { PredictionResponse } from './types';

function App() {
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await analyzeSarcasm(text);
      setResult(response);
      saveToHistory(text, response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExampleSelect = (text: string) => {
    handleAnalyze(text);
    // Scroll to top to see input
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-[#0f172a] to-gray-900 text-white">
      <div className="container mx-auto py-8">
        <Header />

        <InputSection
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
        />

        {/* Error Display */}
        {error && (
          <motion.div
            className="max-w-4xl mx-auto px-4 mt-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="bg-danger/10 border border-danger/30 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-danger mb-1">Error</h4>
                <p className="text-sm text-gray-300">{error}</p>
                <p className="text-xs text-gray-400 mt-2">
                  Make sure the FastAPI backend is running on http://localhost:8000
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Results */}
        <ResultsDisplay result={result} onReset={() => setResult(null)} />

        {/* Example Cards */}
        {!result && !isLoading && (
          <ExampleCards onSelectExample={handleExampleSelect} />
        )}

        {/* Footer */}
        <motion.footer
          className="max-w-6xl mx-auto px-4 py-12 mt-16 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Model Info */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-primary">Model Information</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• <strong>Architecture:</strong> XLM-RoBERTa Base</li>
                <li>• <strong>Parameters:</strong> 278M</li>
                <li>• <strong>Languages:</strong> English, Hindi</li>
                <li>• <strong>Max Length:</strong> 128 tokens</li>
                <li>• <strong>F1 Score:</strong> 81.73%</li>
                <li>• <strong>Accuracy:</strong> 83.93%</li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-primary">Resources</h3>
              <div className="space-y-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>
                <a
                  href="http://localhost:8000/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                  API Documentation
                </a>
                <a
                  href="https://huggingface.co/transformers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  About XLM-RoBERTa
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
            Made with ❤️ using React, TypeScript, Tailwind CSS & FastAPI
          </div>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;
