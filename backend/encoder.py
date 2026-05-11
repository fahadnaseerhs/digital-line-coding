def text_to_binary(text: str) -> str:
    """
    Convert a string to its binary representation using ASCII encoding.
    Each character becomes an 8-bit binary string.
    Example: "AB" -> "01000001 01000010"
    """
    binary_parts = []
    for char in text:
        ascii_val = ord(char)
        binary_parts.append(format(ascii_val, '08b'))
    return ' '.join(binary_parts)


def binary_string_to_bits(binary_string: str) -> list:
    """
    Strip spaces from binary string and return a flat list of ints (0 or 1).
    """
    return [int(b) for b in binary_string.replace(' ', '')]


if __name__ == "__main__":
    # ── Quick demo of encoder.py ─────────────────────────────────────────────
    test_inputs = ["A", "AB", "Hello", "21-SE-45"]

    for text in test_inputs:
        binary = text_to_binary(text)
        bits   = binary_string_to_bits(binary)
        print(f"Input   : {text!r}")
        print(f"Binary  : {binary}")
        print(f"Bits    : {bits}")
        print(f"Bit count: {len(bits)}")
        print("-" * 60)
