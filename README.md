# Sarcasm Detection API

Production-ready multilingual sarcasm detection using **XLM-RoBERTa**.

## Model Performance

- **F1 Score**: 81.73%
- **Accuracy**: 83.93%
- **Languages**: English, Hindi
- **Model**: XLM-RoBERTa (279M parameters)

## Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Run API Server

```bash
python api.py
# or
uvicorn api:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`

### 3. Test API

**Using Python:**

```python
import requests

url = "http://localhost:8000/predict"
data = {"text": "Oh great, another meeting!"}
response = requests.post(url, json=data)
print(response.json())
```

**Using curl:**

```bash
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{"text": "Oh great, another meeting!"}'
```

## API Endpoints

### POST /predict

Predict if text is sarcastic.

**Request:**
```json
{
  "text": "Oh great, another meeting!"
}
```

**Response:**
```json
{
  "text": "Oh great, another meeting!",
  "is_sarcastic": true,
  "label": "Sarcastic",
  "confidence": 0.9559,
  "confidence_percent": "95.59%",
  "interpretation": "This text is sarcastic...",
  "probabilities": {
    "non_sarcastic": 0.0441,
    "sarcastic": 0.9559
  }
}
```

### POST /batch_predict

Process multiple texts at once.

**Request:**
```json
{
  "texts": [
    "Oh great, another meeting!",
    "The weather is nice today"
  ]
}
```

### GET /model_info

Get model information.

## Using the Inference Script

For standalone usage without API:

```python
from inference import SarcasmDetector

# Initialize
detector = SarcasmDetector(model_path="./model")

# Predict
result = detector.predict("Oh great, another meeting!")
print(result)

# With explanation
result = detector.explain("Oh great, another meeting!")
print(result["interpretation"])

# Batch processing
texts = ["Text 1", "Text 2", "Text 3"]
results = detector.batch_predict(texts)
```

## File Structure

```
deployment_package/
├── model/                 # Model weights and tokenizer
│   ├── config.json
│   ├── pytorch_model.bin
│   ├── tokenizer.json
│   └── ...
├── api.py                 # FastAPI application
├── inference.py           # Inference class
├── requirements.txt       # Python dependencies
└── README.md             # This file
```

## Deployment Options

### Option 1: Local Server
```bash
python api.py
```

### Option 2: Docker (recommended for production)
Create `Dockerfile`:
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY . /app
RUN pip install --no-cache-dir -r requirements.txt
EXPOSE 8000
CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:
```bash
docker build -t sarcasm-api .
docker run -p 8000:8000 sarcasm-api
```

### Option 3: Cloud Deployment

**AWS Lambda / Google Cloud Functions:**
- Package model with serverless framework
- Use API Gateway for HTTP endpoints

**Hugging Face Spaces:**
- Upload to Hugging Face for free hosting
- Automatic Gradio/Streamlit interface

## Performance Considerations

- **Latency**: ~50-100ms per request (GPU), ~200-500ms (CPU)
- **Throughput**: ~10-20 requests/second (single GPU)
- **Memory**: ~2GB RAM + ~1GB GPU memory

## Troubleshooting

**Issue**: Model not loading
- Ensure `model/` directory contains all files
- Check PyTorch and Transformers versions

**Issue**: Slow inference
- Use GPU if available
- Enable batch processing for multiple texts
- Consider model quantization for faster CPU inference

## License & Citation

If you use this model, please cite:

```
Multilingual Sarcasm Detection using XLM-RoBERTa
English-Hindi Bilingual Dataset
F1 Score: 81.73% | Accuracy: 83.93%
```

## Support

For issues or questions, please check:
- Model files in `model/` directory
- Requirements properly installed
- FastAPI running on correct port

---

**Created**: 2025-11-22
**Model Version**: 1.0.0
