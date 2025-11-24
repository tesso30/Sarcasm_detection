# Sarcasm AI - Frontend

Modern, professional web application for the Multilingual Sarcasm Detection AI system.

## 🚀 Features

- **Modern UI/UX**: Dark mode with glassmorphism effects and gradient accents
- **Smooth Animations**: Powered by Framer Motion for seamless transitions
- **Real-time Analysis**: Instant sarcasm detection for English & Hindi text
- **Interactive Examples**: Pre-loaded examples for quick testing
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **TypeScript**: Fully typed for better developer experience
- **Performance Optimized**: Fast loading and smooth interactions

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **HTTP Client**: Axios

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Backend API** running on `http://localhost:8000`

## 🔧 Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## 🏃 Running the Application

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # App header with branding
│   │   ├── InputSection.tsx # Text input and controls
│   │   ├── ResultsDisplay.tsx # Analysis results
│   │   ├── ExampleCards.tsx # Pre-loaded examples
│   │   ├── ConfidenceBar.tsx # Confidence visualization
│   │   └── LoadingSpinner.tsx # Loading animation
│   ├── services/            # API integration
│   │   └── api.ts           # Axios API calls
│   ├── types/               # TypeScript types
│   │   └── index.ts         # Type definitions
│   ├── utils/               # Utility functions
│   │   └── helpers.ts       # Helper functions
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript config
└── vite.config.ts           # Vite configuration
```

## 🎨 Design System

### Color Palette

- **Background**: `#0f172a` (Dark blue-gray)
- **Primary**: `#8b5cf6` (Purple)
- **Secondary**: `#3b82f6` (Blue)
- **Success**: `#10b981` (Green)
- **Danger**: `#ef4444` (Red)
- **Text**: `#f8fafc` (Light gray)

### Typography

- **Font Family**: Inter
- **Headings**: Bold, 2xl-4xl sizes
- **Body**: Regular, base-lg sizes

### Effects

- **Glassmorphism**: `backdrop-blur-lg` with translucent backgrounds
- **Gradients**: Purple to blue gradients
- **Shadows**: Subtle `shadow-2xl` on cards
- **Animations**: Smooth transitions and micro-interactions

## 🔌 API Integration

The frontend communicates with the FastAPI backend at `http://localhost:8000`.

### Endpoints Used

- `POST /predict` - Analyze text for sarcasm
- `GET /model_info` - Get model information
- `GET /` - Health check

### Example API Call

```typescript
import { analyzeSarcasm } from './services/api';

const result = await analyzeSarcasm("Oh great, another meeting!");
console.log(result);
// {
//   text: "Oh great, another meeting!",
//   is_sarcastic: true,
//   label: "Sarcastic",
//   confidence: 0.9559,
//   confidence_percent: "95.59%",
//   interpretation: "...",
//   probabilities: { ... }
// }
```

## ⌨️ Keyboard Shortcuts

- `Ctrl/Cmd + Enter` - Analyze current text

## 🎯 Key Features Explained

### 1. Input Section
- Large textarea for text input
- Character counter
- Language selector (Auto-detect, English, Hindi)
- Keyboard shortcut support
- Clear button

### 2. Results Display
- Animated emoji indicator (😏 or 😐)
- Color-coded labels
- Confidence bar with animation
- Probability distribution pie chart
- Interpretation section
- Copy result button

### 3. Example Cards
- Pre-loaded examples in English and Hindi
- One-click analysis
- Expected labels shown
- Hover animations

### 4. Error Handling
- Connection error notifications
- Empty input validation
- User-friendly error messages
- Retry functionality

## 🔍 Development Tips

### Running Backend

Before starting the frontend, ensure your FastAPI backend is running:

```bash
cd ..  # Go to deployment_package root
python api.py
```

The backend should be accessible at `http://localhost:8000`

### Hot Reload

Vite provides instant hot module replacement (HMR). Any changes you make to the code will be reflected immediately in the browser without a full page reload.

### TypeScript

The project uses strict TypeScript. All components and functions are fully typed for better IDE support and error catching.

## 🚢 Deployment

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Import repository in Vercel
3. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Add environment variable (if needed):
   - `VITE_API_URL=https://your-backend-url.com`

### Option 2: Netlify

1. Push your code to GitHub
2. Import repository in Netlify
3. Configure build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`

### Option 3: Docker

Create a `Dockerfile` in the frontend directory:

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:

```bash
docker build -t sarcasm-frontend .
docker run -p 3000:80 sarcasm-frontend
```

## 🐛 Troubleshooting

### Issue: "Cannot connect to API"

**Solution**: 
- Ensure the FastAPI backend is running on `http://localhost:8000`
- Check if CORS is properly configured in the backend
- Verify network connectivity

### Issue: "Dependencies not installing"

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Issue: "Port 3000 already in use"

**Solution**:
- Change the port in `vite.config.ts`
- Or kill the process using port 3000

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and tests
5. Submit a pull request

## 📄 License

This project is part of the Multilingual Sarcasm Detection System.

## 👨‍💻 Author

Created with ❤️ using React, TypeScript, Tailwind CSS & FastAPI

---

**Need Help?** Check the [main README](../README.md) or open an issue on GitHub.
