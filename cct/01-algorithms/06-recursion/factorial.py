def factorial(n: int) -> int:
    if n < 0:
        raise ValueError("negative input")
    if n == 0:
        return 1
    return n * factorial(n - 1)


if __name__ == "__main__":
    print(factorial(5))
