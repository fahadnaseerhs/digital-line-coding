from pydantic import BaseModel
from typing import List


class EncodeRequest(BaseModel):
    text: str
    scheme: str  # unipolar_nrz | unipolar_rz | manchester | diff_manchester | ami | pseudo_ternary


class SchemeParameters(BaseModel):
    bit_duration: float
    voltage_levels: List[float]
    bandwidth: float
    bandwidth_label: str


class EncodeResponse(BaseModel):
    binary_string: str
    time: List[float]
    voltage: List[float]
    parameters: SchemeParameters


# ── PCM Models ───────────────────────────────────────────────────────────────

class PCMRequest(BaseModel):
    signal_frequency: float      # Hz — how fast the sine wave oscillates
    signal_amplitude: float      # V  — peak voltage
    sampling_frequency: float    # Hz — samples per second
    quantization_levels: int     # number of discrete levels (must be power of 2)
    duration: float              # seconds — length of the signal


class PCMResponse(BaseModel):
    time_analog: List[float]       # dense time axis for smooth sine plot
    signal_analog: List[float]     # original analog signal values
    time_samples: List[float]      # sample instant time points
    sample_values: List[float]     # amplitude at each sample instant
    quantized_values: List[float]  # snapped amplitude at each sample (staircase)
    pcm_binary: str                # full PCM bitstream e.g. "011 100 101 010"
    bits_per_sample: int           # log2(quantization_levels)
    bit_rate: float                # sampling_frequency × bits_per_sample
    nyquist_satisfied: bool        # True if sampling_freq >= 2 × signal_freq


if __name__ == "__main__":
    # ── Demo: build and print sample request / response objects ─────────────
    req = EncodeRequest(text="Ali", scheme="manchester")
    print("EncodeRequest:")
    print(f"  text   = {req.text!r}")
    print(f"  scheme = {req.scheme!r}")

    params = SchemeParameters(
        bit_duration=1.0,
        voltage_levels=[0.0, 1.0],
        bandwidth=2.0,
        bandwidth_label="2/T",
    )

    resp = EncodeResponse(
        binary_string="01000001 01101100 01101001",
        time=[0.0, 0.01, 0.02],
        voltage=[1.0, 0.0, 1.0],
        parameters=params,
    )
    print("\nEncodeResponse (sample):")
    print(f"  binary_string = {resp.binary_string!r}")
    print(f"  time[:3]      = {resp.time}")
    print(f"  voltage[:3]   = {resp.voltage}")
    print(f"  parameters    = {resp.parameters}")
