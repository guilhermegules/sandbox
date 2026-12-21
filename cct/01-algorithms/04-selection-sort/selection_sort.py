def selection_sort(values: list[int]) -> list[int]:
    result = values.copy()
    for first in range(len(result) - 1):
        minimum = first
        for index in range(first + 1, len(result)):
            if result[index] < result[minimum]:
                minimum = index
        result[first], result[minimum] = result[minimum], result[first]
    return result


if __name__ == "__main__":
    print(selection_sort([3, -1, 3, 0]))
