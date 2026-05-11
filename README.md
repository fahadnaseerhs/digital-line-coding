# Digital Line Coding & PCM Visualizer

**Communication Systems Assignment 2**  
Fahad Naseer

A full-stack web application for visualizing digital line coding techniques and PCM modulation. Built with FastAPI (Python) backend and React + Vite frontend.

---

## Features

### Task 1 — Line Coding
- Converts any text input to ASCII binary
- Generates and plots waveforms for 6 schemes:
  - Unipolar NRZ
  - Unipolar RZ
  - Manchester Encoding
  - Differential Manchester Encoding
  - Bipolar AMI
  - Pseudo-Ternary
- Displays bit duration, bandwidth, and voltage levels

### Task 2 — PCM Modulation
- Configurable signal frequency, amplitude, sampling frequency, quantization levels, and duration
- Four-stage pipeline visualization:
  1. Original analog signal
  2. Sampled signal (stem plot)
  3. Quantized signal (staircase)
  4. PCM binary output (NRZ waveform)
- Nyquist theorem check with warning banner

---

## Project Structure

```
├── backend/
│   ├── main.py          # FastAPI app + routes
│   ├── encoder.py       # Text → binary logic
│   ├── schemes.py       # All 6 line coding scheme functions
│   ├── pcm.py           # PCM pipeline logic
│   ├── models.py        # Pydantic request/response models
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── api/         # Axios API calls
    │   ├── hooks/       # React state + API hooks
    │   ├── components/  # All UI components
    │   └── constants/   # Scheme metadata, Plotly config
    ├── index.html
    └── package.json
```

---

## Running Locally

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python main.py
```

API runs at `http://localhost:8000`  
Swagger docs at `http://localhost:8000/docs`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`

> Both servers must be running simultaneously.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/encode` | Text → binary + waveform data |
| POST | `/api/pcm` | PCM pipeline for analog signal |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python, FastAPI, NumPy, Pydantic |
| Frontend | React, Vite, Plotly.js, Framer Motion, Axios |
| Fonts | Space Grotesk, DM Sans, JetBrains Mono |
