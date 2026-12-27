def quicksort(values: list[int]) -> list[int]:
    if len(values) < 2:
        return values.copy()
    pivot = values[len(values) // 2]
    smaller, equal, larger = [], [], []
    for value in values:
        if value < pivot:
            smaller.append(value)
        elif value > pivot:
            larger.append(value)
        else:
            equal.append(value)
    return quicksort(smaller) + equal + quicksort(larger)


if __name__ == "__main__":
    print(quicksort([3, -1, 3, 0]))
