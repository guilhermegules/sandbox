from collections import Counter
from math import log2


def entropy(message: str) -> float:
    if not message:
        raise ValueError("empty message")

    probabilities = (count / len(message) for count in Counter(message).values())
    return sum(p * log2(1 / p) for p in probabilities)


if __name__ == "__main__":
    print(entropy("abba"))
