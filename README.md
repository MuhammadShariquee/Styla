# STYLA — Your AI Stylist

> AI-powered personal styling. Face shape analysis, skin tone mapping, personalized fashion recommendations.

**Author:** Muhammad Sharique  
**Stack:** React + Vite + Framer Motion · FastAPI · OpenCV · MediaPipe

---

## Quick Start

### 1 — Backend (FastAPI + CV)

```bash
cd backend

# Create a virtual environment (recommended)
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload --port 8000
```

Backend runs at: `http://localhost:8000`  
Docs available at: `http://localhost:8000/docs`

---

### 2 — Frontend (React + Vite)

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## How It Works

```
User → Upload Photo / Live Camera
     ↓
FastAPI → MediaPipe FaceMesh (468 landmarks)
     ↓
Face Shape Classification (geometric ratio analysis)
     ↓
Skin Tone Analysis (RGB pixel sampling, undertone detection)
     ↓
Rule-Based Recommendation Engine
     ↓
Style Profile: hairstyles, colours, outfits, grooming
```

### Face Shape Detection
MediaPipe extracts 468 facial landmarks. Key geometric ratios are computed:
- Face height / width ratio
- Jaw width / face width
- Forehead / jaw ratio
- Cheekbone / jaw ratio

These are mapped to 6 face shapes: **Oval, Round, Square, Diamond, Heart, Oblong**

### Skin Tone Analysis
RGB pixels are sampled from cheek, forehead, and nose regions. Warm vs cool signal is computed by comparing red/yellow vs blue/pink channel bias.  
Result: **Warm / Cool / Neutral** undertone + **Fair / Light / Medium / Tan / Deep** depth

### Recommendation Engine
Rule-based system mapping:
- `face_shape × skin_undertone` → style aesthetics
- `face_shape` → hairstyles, beard, what to avoid
- `skin_undertone` → colour palette, outfit styles, grooming tips

---

## API Endpoints

| Method | Endpoint        | Description                          |
|--------|-----------------|--------------------------------------|
| GET    | `/`             | Health check                         |
| GET    | `/health`       | Status                               |
| POST   | `/analyse`      | Full analysis — returns style profile |
| POST   | `/detect-face`  | Quick face detection check           |

---

## Project Structure

```
styla/
├── backend/
│   ├── main.py              ← FastAPI app, all CV logic, recommendation engine
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── LandingScreen.jsx
    │   │   ├── CaptureScreen.jsx
    │   │   ├── ProcessingScreen.jsx
    │   │   └── ResultsScreen.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Notes

- Camera requires HTTPS in production (localhost is exempt)
- For best accuracy: good front-facing lighting, neutral expression, face clearly visible
- MediaPipe runs server-side, so no heavy browser dependencies
- All analysis is **stateless** — no data is stored

---

## Portfolio Context

STYLA demonstrates:
- Computer vision with MediaPipe + OpenCV
- Rule-based AI recommendation systems
- Modern dark luxury UI with Framer Motion animations
- Full-stack React + FastAPI integration
- Real-world product thinking and UX design
