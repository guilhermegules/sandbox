# Quicksort with three partitions

## Concept

Choose the middle item as pivot. Group smaller, equal and larger values, then recursively sort only the outer groups. Lists of length zero or one are complete. Balanced splits take O(n log n) time and O(n) peak list space. Repeated extreme pivots can take O(n²) time and O(n²) space because active calls retain their partitions.

## Worked example

For `[3, -1, 3, 0]`, index 2 gives pivot 3. The groups are `[-1, 0]`, `[3, 3]` and `[]`. Sorting the first group around 0 and joining gives `[-1, 0, 3, 3]`.

## Try it

How many partition passes does `[7, 7, 7, 7]` need?

<details>
<summary>Check your prediction</summary>

One. Every item enters the equal group, so both recursive calls receive empty lists.

</details>

From this topic folder, run the demo and tests.

```bash
python3 -B quicksort.py
python3 -B -m unittest -v
```

The demo prints `[-1, 0, 3, 3]`.

## Further reading

Trace [Princeton’s partitioning example](https://algs4.cs.princeton.edu/23quicksort/). Where can smaller values appear after the pivot is in place?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
