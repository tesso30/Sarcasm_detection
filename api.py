"""
FastAPI Application for Sarcasm Detection
Run with: uvicorn api:app --reload --host 0.0.0.0 --port 8000
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
from inference import SarcasmDetector

# Initialize FastAPI app
app = FastAPI(
    title="Sarcasm Detection API",
    description="Multilingual Sarcasm Detection using XLM-RoBERTa",
    version="1.0.0"
)

# Add CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change to specific origins in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize model
print("Loading model...")
detector = SarcasmDetector(model_path="./model")
print("Model ready!")

# Request/Response models
class TextInput(BaseModel):
    text: str

class BatchTextInput(BaseModel):
    texts: List[str]

class PredictionResponse(BaseModel):
    text: str
    is_sarcastic: bool
    label: str
    confidence: float
    confidence_percent: str
    interpretation: Optional[str] = None
    probabilities: Optional[dict] = None

# Routes
@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "Sarcasm Detection API",
        "status": "running",
        "model": "XLM-RoBERTa",
        "version": "1.0.0"
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict(input_data: TextInput):
    """
    Predict if text is sarcastic

    Args:
        input_data: TextInput with 'text' field

    Returns:
        PredictionResponse with prediction results
    """
    try:
        result = detector.explain(input_data.text)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/batch_predict")
async def batch_predict(input_data: BatchTextInput):
    """
    Predict on multiple texts

    Args:
        input_data: BatchTextInput with 'texts' field

    Returns:
        List of prediction results
    """
    try:
        results = detector.batch_predict(input_data.texts)
        return {"predictions": results, "count": len(results)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/model_info")
async def model_info():
    """Get model information"""
    return {
        "model_name": "XLM-RoBERTa",
        "languages": ["English", "Hindi"],
        "max_length": 128,
        "device": detector.device,
        "classes": ["Non-Sarcastic", "Sarcastic"]
    }

if __name__ == "__main__":
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)
