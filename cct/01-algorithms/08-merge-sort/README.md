# Merge sort with stable ties

## Concept

Split at the middle until each piece has at most one item. Merge by taking the smaller front value, choosing the left on ties to preserve order. Each level processes n items across all pieces. Time is Theta(n log n), with O(n) peak extra list space and O(log n) stack space.

## Worked example

Split `[3, -1, 3, 0]` into `[3, -1]` and `[3, 0]`. They sort to `[-1, 3]` and `[0, 3]`. Take -1, then 0, then the left 3 and finally the right 3 to form `[-1, 0, 3, 3]`.

## Try it

When merging `[2, 6]` with `[1, 4, 5]`, which value can you append without another comparison?

<details>
<summary>Check your prediction</summary>

After taking 1, 2, 4 and 5, the right list is empty. Append 6.

</details>

From this topic folder, run the demo and tests.

```bash
python3 -B merge_sort.py
python3 -B -m unittest -v
```

The demo prints `[-1, 0, 3, 3]`.

## Further reading

Study [Princeton’s merge diagrams](https://algs4.cs.princeton.edu/22mergesort/). How can you combine two sorted lists by comparing only their first remaining values?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
