export interface PredictionRequest {
  text: string;
}

export interface PredictionResponse {
  text: string;
  is_sarcastic: boolean;
  label: string;
  confidence: number;
  confidence_percent: string;
  interpretation?: string;
  probabilities?: {
    non_sarcastic: number;
    sarcastic: number;
  };
}

export interface ExampleText {
  id: number;
  text: string;
  language: string;
  expectedLabel: string;
}

export interface AnalysisHistory {
  id: string;
  timestamp: number;
  text: string;
  result: PredictionResponse;
}
