import sys
import os

# Ensure the backend directory is on the path so sibling modules resolve
# correctly both locally and on Vercel serverless.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models import EncodeRequest, EncodeResponse, SchemeParameters, PCMRequest, PCMResponse
from encoder import text_to_binary, binary_string_to_bits
from schemes import SCHEME_MAP, SCHEME_PARAMS, BIT_DURATION
from pcm import process_pcm

app = FastAPI(
    title="Line Coding API",
    description="Converts text to binary and generates digital line coding waveform data.",
    version="1.0.0",
)

# Allow configured origins; defaults to wildcard for local dev
_raw_origins = os.environ.get("ALLOWED_ORIGINS", "*")
_origins = [o.strip() for o in _raw_origins.split(",")] if _raw_origins != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

VALID_SCHEMES = list(SCHEME_MAP.keys())


@app.get("/")
def root():
    return {
        "message": "Line Coding API is running.",
        "valid_schemes": VALID_SCHEMES,
    }


@app.post("/api/encode", response_model=EncodeResponse)
def encode(request: EncodeRequest):
    # ── Validate scheme ──────────────────────────────────────────────────────
    if request.scheme not in SCHEME_MAP:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid scheme '{request.scheme}'. Valid options: {VALID_SCHEMES}",
        )

    # ── Validate input text ──────────────────────────────────────────────────
    if not request.text or not request.text.strip():
        raise HTTPException(status_code=400, detail="Input text cannot be empty.")

    if len(request.text) > 100:
        raise HTTPException(status_code=400, detail="Input text too long. Max 100 characters.")

    # ── Step 1: Text → Binary ────────────────────────────────────────────────
    binary_string = text_to_binary(request.text)
    bits = binary_string_to_bits(binary_string)

    # ── Step 2: Binary → Waveform ────────────────────────────────────────────
    scheme_fn = SCHEME_MAP[request.scheme]
    time_array, voltage_array = scheme_fn(bits)

    # ── Step 3: Parameters ───────────────────────────────────────────────────
    params_raw = SCHEME_PARAMS[request.scheme]
    parameters = SchemeParameters(
        bit_duration=BIT_DURATION,
        voltage_levels=params_raw["voltage_levels"],
        bandwidth=params_raw["bandwidth"],
        bandwidth_label=params_raw["bandwidth_label"],
    )

    return EncodeResponse(
        binary_string=binary_string,
        time=time_array,
        voltage=voltage_array,
        parameters=parameters,
    )


@app.post("/api/pcm", response_model=PCMResponse)
def pcm_encode(request: PCMRequest):
    # ── Validate inputs ──────────────────────────────────────────────────────
    if request.signal_frequency <= 0:
        raise HTTPException(status_code=400, detail="signal_frequency must be greater than 0.")

    if request.signal_amplitude <= 0:
        raise HTTPException(status_code=400, detail="signal_amplitude must be greater than 0.")

    if request.sampling_frequency <= 0:
        raise HTTPException(status_code=400, detail="sampling_frequency must be greater than 0.")

    if request.quantization_levels < 2:
        raise HTTPException(status_code=400, detail="quantization_levels must be at least 2.")

    # Must be a power of 2 so log2 gives a whole number of bits
    levels = request.quantization_levels
    if levels & (levels - 1) != 0:
        raise HTTPException(status_code=400, detail="quantization_levels must be a power of 2 (e.g. 2, 4, 8, 16, 256).")

    if request.duration <= 0 or request.duration > 10:
        raise HTTPException(status_code=400, detail="duration must be between 0 and 10 seconds.")

    expected_samples = int(request.sampling_frequency * request.duration)
    if expected_samples < 2:
        raise HTTPException(
            status_code=400,
            detail="Too few samples. Increase duration or sampling frequency."
        )

    # ── Run PCM pipeline ─────────────────────────────────────────────────────
    result = process_pcm(
        signal_frequency=request.signal_frequency,
        signal_amplitude=request.signal_amplitude,
        sampling_frequency=request.sampling_frequency,
        quantization_levels=request.quantization_levels,
        duration=request.duration,
    )

    return PCMResponse(**result)


if __name__ == "__main__":
    import uvicorn
    import os
    # Ensure working directory is the backend folder so module imports resolve
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    print("Starting Line Coding API server...")
    print("Swagger UI available at: http://127.0.0.1:8000/docs")
    print("ReDoc available at:      http://127.0.0.1:8000/redoc")
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
