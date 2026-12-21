def signal_units(symbol: str) -> int:
    if not symbol or any(mark not in ".-" for mark in symbol):
        raise ValueError("invalid marks")

    marks = sum(1 if mark == "." else 3 for mark in symbol)
    gaps = len(symbol) - 1
    return marks + gaps


if __name__ == "__main__":
    print(signal_units(".-"))
