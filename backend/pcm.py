import numpy as np
from math import log2

# Number of points for the smooth analog signal plot
ANALOG_POINTS = 10000


def generate_analog_signal(
    signal_frequency: float,
    signal_amplitude: float,
    duration: float,
) -> tuple:
    """
    Step 1 — Generate a dense sine wave for the original analog signal.
    Returns (time_analog, signal_analog) as numpy arrays.
    """
    time_analog = np.linspace(0, duration, ANALOG_POINTS, endpoint=False)
    signal_analog = signal_amplitude * np.sin(2 * np.pi * signal_frequency * time_analog)
    return time_analog, signal_analog


def sample_signal(
    signal_frequency: float,
    signal_amplitude: float,
    sampling_frequency: float,
    duration: float,
) -> tuple:
    """
    Step 2 — Sample the analog signal at uniform intervals.
    Returns (time_samples, sample_values) as numpy arrays.
    """
    sampling_interval = 1.0 / sampling_frequency
    time_samples = np.arange(0, duration, sampling_interval)
    sample_values = signal_amplitude * np.sin(2 * np.pi * signal_frequency * time_samples)
    return time_samples, sample_values


def quantize_signal(
    sample_values: np.ndarray,
    signal_amplitude: float,
    quantization_levels: int,
) -> tuple:
    """
    Step 3 — Snap each sample to the nearest quantization level.

    Levels are uniformly distributed between -amplitude and +amplitude.
    Returns (quantized_values, level_array) as numpy arrays.
    """
    # Build the discrete levels
    step_size = (2.0 * signal_amplitude) / quantization_levels
    # Level centres: from -amplitude + step/2 up to +amplitude - step/2
    levels = np.array([
        -signal_amplitude + step_size * (i + 0.5)
        for i in range(quantization_levels)
    ])

    quantized_values = np.zeros(len(sample_values))
    for idx, sample in enumerate(sample_values):
        # Find the nearest level
        nearest = np.argmin(np.abs(levels - sample))
        quantized_values[idx] = levels[nearest]

    return quantized_values, levels


def encode_pcm(
    quantized_values: np.ndarray,
    signal_amplitude: float,
    quantization_levels: int,
) -> tuple:
    """
    Step 4 — Map each quantized value to a binary code.

    Level index 0 → lowest level → binary "000..."
    Returns (pcm_binary_string, bits_per_sample).
    """
    bits_per_sample = int(log2(quantization_levels))
    step_size = (2.0 * signal_amplitude) / quantization_levels

    binary_codes = []
    for qval in quantized_values:
        # Recover level index from quantized value
        # qval = -amplitude + step*(i + 0.5)  →  i = (qval + amplitude)/step - 0.5
        raw_index = (qval + signal_amplitude) / step_size - 0.5
        level_index = int(round(raw_index))
        # Clamp to valid range
        level_index = max(0, min(quantization_levels - 1, level_index))
        binary_codes.append(format(level_index, f'0{bits_per_sample}b'))

    pcm_binary = ' '.join(binary_codes)
    return pcm_binary, bits_per_sample


def process_pcm(
    signal_frequency: float,
    signal_amplitude: float,
    sampling_frequency: float,
    quantization_levels: int,
    duration: float,
) -> dict:
    """
    Full PCM pipeline — runs all four steps and returns a dict
    ready to be packed into PCMResponse.
    """
    # Step 1 — Analog signal
    time_analog, signal_analog = generate_analog_signal(
        signal_frequency, signal_amplitude, duration
    )

    # Step 2 — Sampling
    time_samples, sample_values = sample_signal(
        signal_frequency, signal_amplitude, sampling_frequency, duration
    )

    # Step 3 — Quantization
    quantized_values, _ = quantize_signal(sample_values, signal_amplitude, quantization_levels)

    # Step 4 — Binary encoding
    pcm_binary, bits_per_sample = encode_pcm(
        quantized_values, signal_amplitude, quantization_levels
    )

    # Derived parameters
    bit_rate = sampling_frequency * bits_per_sample
    nyquist_satisfied = sampling_frequency >= 2 * signal_frequency

    return {
        "time_analog":       time_analog.tolist(),
        "signal_analog":     signal_analog.tolist(),
        "time_samples":      time_samples.tolist(),
        "sample_values":     sample_values.tolist(),
        "quantized_values":  quantized_values.tolist(),
        "pcm_binary":        pcm_binary,
        "bits_per_sample":   bits_per_sample,
        "bit_rate":          bit_rate,
        "nyquist_satisfied": nyquist_satisfied,
    }


if __name__ == "__main__":
    # ── Demo: run the full PCM pipeline and print results ────────────────────
    test_cases = [
        # (sig_freq, amplitude, samp_freq, levels, duration, label)
        (5.0,  1.0, 40.0,  8,  1.0, "Normal — 8 levels, Nyquist satisfied"),
        (5.0,  1.0, 16.0, 16,  1.0, "Normal — 16 levels, Nyquist satisfied"),
        (5.0,  1.0,  8.0,  8,  1.0, "ALIASING — sampling_freq < 2 × signal_freq"),
    ]

    for sig_freq, amp, samp_freq, levels, dur, label in test_cases:
        print(f"\n{'='*60}")
        print(f"Test : {label}")
        print(f"  signal_frequency    = {sig_freq} Hz")
        print(f"  signal_amplitude    = {amp} V")
        print(f"  sampling_frequency  = {samp_freq} Hz")
        print(f"  quantization_levels = {levels}")
        print(f"  duration            = {dur} s")

        result = process_pcm(sig_freq, amp, samp_freq, levels, dur)

        print(f"\n  --- Outputs ---")
        print(f"  Analog points       : {len(result['time_analog'])}")
        print(f"  Sample count        : {len(result['time_samples'])}")
        print(f"  bits_per_sample     : {result['bits_per_sample']}")
        print(f"  bit_rate            : {result['bit_rate']} bps")
        print(f"  nyquist_satisfied   : {result['nyquist_satisfied']}")
        print(f"  First 5 samples     : {result['sample_values'][:5]}")
        print(f"  First 5 quantized   : {result['quantized_values'][:5]}")
        print(f"  PCM binary (first 5 codes): {' '.join(result['pcm_binary'].split()[:5])} ...")
