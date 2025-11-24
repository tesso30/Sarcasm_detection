import type { AnalysisHistory, PredictionResponse } from '../types';

export const saveToHistory = (text: string, result: PredictionResponse): void => {
  const history = getHistory();
  const newEntry: AnalysisHistory = {
    id: Date.now().toString(),
    timestamp: Date.now(),
    text,
    result,
  };
  
  const updatedHistory = [newEntry, ...history].slice(0, 10); // Keep last 10
  localStorage.setItem('sarcasm_history', JSON.stringify(updatedHistory));
};

export const getHistory = (): AnalysisHistory[] => {
  try {
    const stored = localStorage.getItem('sarcasm_history');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const clearHistory = (): void => {
  localStorage.removeItem('sarcasm_history');
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const formatTimestamp = (timestamp: number): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
  return date.toLocaleDateString();
};
