import axios from 'axios';
import type { PredictionRequest, PredictionResponse } from '../types';

const API_BASE_URL = 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const analyzeSarcasm = async (text: string): Promise<PredictionResponse> => {
  try {
    const response = await apiClient.post<PredictionResponse>('/predict', {
      text,
    } as PredictionRequest);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') {
        throw new Error('Request timeout. Please try again.');
      }
      if (error.response) {
        throw new Error(error.response.data.detail || 'Server error occurred');
      }
      if (error.request) {
        throw new Error('Unable to connect to the API. Please ensure the backend is running on http://localhost:8000');
      }
    }
    throw new Error('An unexpected error occurred');
  }
};

export const getModelInfo = async () => {
  try {
    const response = await apiClient.get('/model_info');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch model info:', error);
    return null;
  }
};

export const checkHealth = async (): Promise<boolean> => {
  try {
    const response = await apiClient.get('/');
    return response.status === 200;
  } catch {
    return false;
  }
};
