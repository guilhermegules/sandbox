def binary_search(values: list[int], target: int) -> int | None:
    low, high = 0, len(values)
    while low < high:
        middle = (low + high) // 2
        value = values[middle]
        if value == target:
            return middle
        if value < target:
            low = middle + 1
        else:
            high = middle
    return None


if __name__ == "__main__":
    print(binary_search([3, 8, 12, 17, 23, 31, 42], 23))
