# 🚀 Quick Start Guide - Sarcasm Detection System

Get your full-stack sarcasm detection application running in 5 minutes!

## Prerequisites

- Python 3.9+
- Node.js 16+
- npm or yarn

## Step 1: Start the Backend API

Open a terminal in the `deployment_package` directory:

```bash
# Install Python dependencies (if not already installed)
pip install -r requirements.txt

# Start the FastAPI server
python api.py
```

**Expected Output:**
```
Loading model from ./model...
Model loaded on cuda/cpu
Model ready!
INFO:     Uvicorn running on http://0.0.0.0:8000
```

✅ Backend is now running at `http://localhost:8000`

## Step 2: Start the Frontend

Open a **new terminal** in the `frontend` directory:

```bash
cd frontend

# Install dependencies (first time only)
npm install

# Start the development server
npm run dev
```

**Expected Output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

✅ Frontend is now running at `http://localhost:3000`

## Step 3: Test the Application

1. Open your browser and go to `http://localhost:3000`
2. You should see the **Sarcasm AI** interface
3. Try the example texts or type your own
4. Click "Analyze Sarcasm" to see results!

## 🎨 What You'll See

### Beautiful UI Features:
- ✨ Dark mode with glassmorphism effects
- 🎭 Animated emoji indicators (😏 for sarcastic, 😐 for non-sarcastic)
- 📊 Confidence bars and probability charts
- 🎯 Real-time analysis results
- 📱 Fully responsive design

### Interactive Elements:
- Click example cards for instant analysis
- Keyboard shortcut: `Ctrl/Cmd + Enter` to analyze
- Copy results button
- Clear input button
- Language selector

## 🔧 Troubleshooting

### Backend Issues

**Problem: "Module not found"**
```bash
pip install -r requirements.txt
```

**Problem: "Model not loading"**
- Ensure the `model/` directory exists with all model files
- Check that `pytorch_model.bin` is present

### Frontend Issues

**Problem: "Cannot find module"**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**Problem: "Port 3000 already in use"**
- Change port in `frontend/vite.config.ts`
- Or use: `npm run dev -- --port 3001`

**Problem: "Cannot connect to API"**
- Ensure backend is running on `http://localhost:8000`
- Check browser console for CORS errors
- Verify `api.py` has CORS middleware enabled

## 📁 Project Structure

```
deployment_package/
├── model/              # Pre-trained XLM-RoBERTa model
├── api.py              # FastAPI backend server
├── inference.py        # Model inference logic
├── frontend/           # React + TypeScript frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── services/   # API integration
│   │   └── App.tsx     # Main app
│   └── package.json
└── requirements.txt    # Python dependencies
```

## 🎯 Quick Test Examples

Try these texts to see the system in action:

**Sarcastic Examples:**
- "Oh great, another Monday morning!"
- "Wow, what amazing customer service"
- "I love spending hours in traffic"

**Non-Sarcastic Examples:**
- "The weather is beautiful today"
- "This is genuinely helpful, thank you!"
- "I'm excited for the weekend"

## 🚀 Production Deployment

### Backend (FastAPI)

**Option 1: Docker**
```bash
# See README.md for Dockerfile
docker build -t sarcasm-api .
docker run -p 8000:8000 sarcasm-api
```

**Option 2: Cloud (Heroku, AWS, GCP)**
- Deploy as a standard Python app
- Set `PORT` environment variable
- Use `uvicorn api:app --host 0.0.0.0 --port $PORT`

### Frontend (React)

**Option 1: Vercel (Recommended)**
1. Push to GitHub
2. Import in Vercel
3. Deploy! (automatically configured)

**Option 2: Netlify**
1. Push to GitHub
2. Import in Netlify
3. Build: `npm run build`
4. Publish: `dist/`

**Option 3: Docker**
```bash
cd frontend
# See frontend/README.md for Dockerfile
docker build -t sarcasm-frontend .
docker run -p 3000:80 sarcasm-frontend
```

## 📊 Performance Metrics

- **Backend Latency**: ~50-100ms (GPU), ~200-500ms (CPU)
- **Frontend Load Time**: <2 seconds
- **Model Accuracy**: 83.93%
- **F1 Score**: 81.73%

## 🎓 API Documentation

Once running, visit:
- **Interactive API Docs**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc

## 🤝 Need Help?

- Check the detailed README files:
  - `README.md` - Backend documentation
  - `frontend/README.md` - Frontend documentation
- Open an issue on GitHub
- Review the API documentation at `/docs`

## ✅ Success Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Can access the UI in browser
- [ ] Example texts work correctly
- [ ] Results display with confidence scores
- [ ] No console errors

---

**Congratulations! 🎉** Your Sarcasm Detection AI system is now live!

Enjoy analyzing sarcasm in English and Hindi with state-of-the-art AI! 😏
