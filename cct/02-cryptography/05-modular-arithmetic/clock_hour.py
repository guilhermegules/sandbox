def clock_hour(hour: int, elapsed: int) -> int:
    if not 0 <= hour < 24:
        raise ValueError("invalid hour")
    return (hour + elapsed) % 24


if __name__ == "__main__":
    print(clock_hour(23, 4))
