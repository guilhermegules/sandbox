from collections import deque


def distances(graph: dict[str, list[str]], start: str) -> dict[str, int]:
    pending = deque([start])
    distance = {start: 0}
    while pending:
        vertex = pending.popleft()
        for neighbor in graph[vertex]:
            if neighbor not in distance:
                distance[neighbor] = distance[vertex] + 1
                pending.append(neighbor)
    return distance


if __name__ == "__main__":
    print(distances({'a': ['b', 'c'], 'b': ['c'], 'c': ['a'], 'd': []}, 'a'))
