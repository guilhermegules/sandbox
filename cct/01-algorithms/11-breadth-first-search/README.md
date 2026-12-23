# Breadth-first search for the fewest edges

## Concept

A first in, first out queue processes vertices in distance layers. Record a vertex when it enters the queue so later paths cannot overwrite its shortest distance. For V reachable vertices and E outgoing edges from them, traversal takes O(V + E) time and O(V) extra space.

## Worked example

Start at a with `{'a': ['b', 'c'], 'b': ['c'], 'c': ['a'], 'd': []}`. Removing a queues b and c at distance 1. Removing b finds c already recorded. Removing c leads back to a. The result is `{'a': 0, 'b': 1, 'c': 1}`. The isolated d stays unreachable.

## Try it

If you remove the edge from a to c, what distance will c receive?

<details>
<summary>Check your prediction</summary>

Two. The queue reaches c through b after two edges.

</details>

From this topic folder, run the demo and tests.

```bash
python3 -B distances.py
python3 -B -m unittest -v
```

The demo prints `{'a': 0, 'b': 1, 'c': 1}`.

## Further reading

Follow the queue in [Open Data Structures, Graph Traversal](https://opendatastructures.org/ods-python/12_3_Graph_Traversal.html). Why does the search find a path with the fewest edges?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
