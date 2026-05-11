import numpy as np
from typing import Tuple

# Number of sample points per bit — higher = smoother waveform
SAMPLES_PER_BIT = 100

# Voltage levels
V_HIGH = 1.0
V_LOW = -1.0
V_ZERO = 0.0

# Bit duration in seconds (1 unit = 1ms conceptually)
BIT_DURATION = 1.0


def _make_time_axis(num_bits: int) -> np.ndarray:
    """Generate a time axis for the full waveform."""
    return np.linspace(0, num_bits * BIT_DURATION, num_bits * SAMPLES_PER_BIT, endpoint=False)


def unipolar_nrz(bits: list) -> Tuple[list, list]:
    """
    Unipolar NRZ (Non-Return to Zero):
      1 -> +V for the full bit duration
      0 ->  0 for the full bit duration
    Bandwidth ≈ 1/T
    """
    time = _make_time_axis(len(bits))
    voltage = np.zeros(len(time))

    for i, bit in enumerate(bits):
        start = i * SAMPLES_PER_BIT
        end = (i + 1) * SAMPLES_PER_BIT
        voltage[start:end] = V_HIGH if bit == 1 else V_ZERO

    return time.tolist(), voltage.tolist()


def unipolar_rz(bits: list) -> Tuple[list, list]:
    """
    Unipolar RZ (Return to Zero):
      1 -> +V for first half, then 0 for second half
      0 ->  0 for the full bit duration
    Bandwidth ≈ 2/T
    """
    time = _make_time_axis(len(bits))
    voltage = np.zeros(len(time))

    half = SAMPLES_PER_BIT // 2

    for i, bit in enumerate(bits):
        start = i * SAMPLES_PER_BIT
        mid = start + half
        end = (i + 1) * SAMPLES_PER_BIT
        if bit == 1:
            voltage[start:mid] = V_HIGH
            voltage[mid:end] = V_ZERO
        else:
            voltage[start:end] = V_ZERO

    return time.tolist(), voltage.tolist()


def manchester(bits: list) -> Tuple[list, list]:
    """
    Manchester Encoding (IEEE 802.3):
      1 -> high-to-low transition at mid-bit  (first half +V, second half 0)
      0 -> low-to-high transition at mid-bit  (first half 0, second half +V)
    Bandwidth ≈ 2/T
    """
    time = _make_time_axis(len(bits))
    voltage = np.zeros(len(time))

    half = SAMPLES_PER_BIT // 2

    for i, bit in enumerate(bits):
        start = i * SAMPLES_PER_BIT
        mid = start + half
        end = (i + 1) * SAMPLES_PER_BIT
        if bit == 1:
            voltage[start:mid] = V_HIGH
            voltage[mid:end] = V_ZERO
        else:
            voltage[start:mid] = V_ZERO
            voltage[mid:end] = V_HIGH

    return time.tolist(), voltage.tolist()


def differential_manchester(bits: list) -> Tuple[list, list]:
    """
    Differential Manchester Encoding:
      - There is ALWAYS a transition at the mid-bit point.
      - Transition at the START of the bit:
          0 -> transition at start (invert from previous level)
          1 -> NO transition at start (continue from previous level)
      - Initial level assumed to be V_ZERO (low).
    Bandwidth ≈ 2/T
    """
    time = _make_time_axis(len(bits))
    voltage = np.zeros(len(time))

    half = SAMPLES_PER_BIT // 2

    # Track the level at the start of each bit — bipolar: V_LOW and V_HIGH
    current_level = V_LOW  # initial state

    for i, bit in enumerate(bits):
        start = i * SAMPLES_PER_BIT
        mid = start + half
        end = (i + 1) * SAMPLES_PER_BIT

        if bit == 0:
            # Transition at start: flip between V_LOW and V_HIGH
            current_level = V_HIGH if current_level == V_LOW else V_LOW

        # First half: current_level
        first_half_level = current_level
        # Mid-bit: always transition between V_LOW and V_HIGH
        second_half_level = V_HIGH if first_half_level == V_LOW else V_LOW

        voltage[start:mid] = first_half_level
        voltage[mid:end] = second_half_level

        # Level going into next bit is the second half level
        current_level = second_half_level

    return time.tolist(), voltage.tolist()


def ami(bits: list) -> Tuple[list, list]:
    """
    Bipolar AMI (Alternate Mark Inversion):
      0 -> 0V for the full bit duration
      1 -> alternates between +V and -V on successive 1s
    Bandwidth ≈ 1/T
    """
    time = _make_time_axis(len(bits))
    voltage = np.zeros(len(time))

    last_polarity = V_LOW  # so first 1 becomes +V

    for i, bit in enumerate(bits):
        start = i * SAMPLES_PER_BIT
        end = (i + 1) * SAMPLES_PER_BIT
        if bit == 0:
            voltage[start:end] = V_ZERO
        else:
            # Flip polarity
            last_polarity = V_HIGH if last_polarity == V_LOW else V_LOW
            voltage[start:end] = last_polarity

    return time.tolist(), voltage.tolist()


def pseudo_ternary(bits: list) -> Tuple[list, list]:
    """
    Pseudo-Ternary Encoding:
      1 -> 0V for the full bit duration
      0 -> alternates between +V and -V on successive 0s
    (Inverse of AMI — zeros alternate, ones are zero-voltage)
    Bandwidth ≈ 1/T
    """
    time = _make_time_axis(len(bits))
    voltage = np.zeros(len(time))

    last_polarity = V_LOW  # so first 0 becomes +V

    for i, bit in enumerate(bits):
        start = i * SAMPLES_PER_BIT
        end = (i + 1) * SAMPLES_PER_BIT
        if bit == 1:
            voltage[start:end] = V_ZERO
        else:
            # Flip polarity
            last_polarity = V_HIGH if last_polarity == V_LOW else V_LOW
            voltage[start:end] = last_polarity

    return time.tolist(), voltage.tolist()


# ── Scheme registry ──────────────────────────────────────────────────────────

SCHEME_MAP = {
    "unipolar_nrz": unipolar_nrz,
    "unipolar_rz": unipolar_rz,
    "manchester": manchester,
    "diff_manchester": differential_manchester,
    "ami": ami,
    "pseudo_ternary": pseudo_ternary,
}

SCHEME_PARAMS = {
    "unipolar_nrz": {
        "voltage_levels": [V_ZERO, V_HIGH],
        "bandwidth": round(1 / BIT_DURATION, 4),
        "bandwidth_label": "1/T",
    },
    "unipolar_rz": {
        "voltage_levels": [V_ZERO, V_HIGH],
        "bandwidth": round(2 / BIT_DURATION, 4),
        "bandwidth_label": "2/T",
    },
    "manchester": {
        "voltage_levels": [V_ZERO, V_HIGH],
        "bandwidth": round(2 / BIT_DURATION, 4),
        "bandwidth_label": "2/T",
    },
    "diff_manchester": {
        "voltage_levels": [V_LOW, V_HIGH],
        "bandwidth": round(2 / BIT_DURATION, 4),
        "bandwidth_label": "2/T",
    },
    "ami": {
        "voltage_levels": [V_LOW, V_ZERO, V_HIGH],
        "bandwidth": round(1 / BIT_DURATION, 4),
        "bandwidth_label": "1/T",
    },
    "pseudo_ternary": {
        "voltage_levels": [V_LOW, V_ZERO, V_HIGH],
        "bandwidth": round(1 / BIT_DURATION, 4),
        "bandwidth_label": "1/T",
    },
}


if __name__ == "__main__":
    # ── Quick demo of every scheme ───────────────────────────────────────────
    from encoder import text_to_binary, binary_string_to_bits

    text   = "Hi"
    binary = text_to_binary(text)
    bits   = binary_string_to_bits(binary)

    print(f"Input  : {text!r}")
    print(f"Binary : {binary}")
    print(f"Bits   : {bits}  ({len(bits)} bits)")
    print("=" * 60)

    for name, fn in SCHEME_MAP.items():
        time_arr, volt_arr = fn(bits)
        params = SCHEME_PARAMS[name]
        print(f"\nScheme : {name}")
        print(f"  Voltage levels : {params['voltage_levels']}")
        print(f"  Bandwidth      : {params['bandwidth']} ({params['bandwidth_label']})")
        print(f"  Time points    : {len(time_arr)}")
        print(f"  Voltage sample : {volt_arr[:10]}  ...")  # first 10 samples
