# Selection sort by choosing the first minimum

## Concept

Scan the unsorted suffix and swap its first minimum into the next open position. Each pass fixes one position. Even sorted input takes Theta(n²) time. The copy uses O(n) space and the scan uses O(1) extra space.

## Worked example

Start with `[3, -1, 3, 0]`. Swap the first 3 with -1 to get `[-1, 3, 3, 0]`. Pick 0 next to get `[-1, 0, 3, 3]`. The final pair is already ordered.

## Try it

How many value comparisons does the same algorithm make on four sorted items?

<details>
<summary>Check your prediction</summary>

Six. The passes still compare against three, then two, then one remaining item.

</details>

From this topic folder, run the demo and tests.

```bash
python3 -B selection_sort.py
python3 -B -m unittest -v
```

The demo prints `[-1, 0, 3, 3]`.

## Further reading

Trace the first pass in [Princeton’s Elementary Sorts](https://algs4.cs.princeton.edu/21elementary/). Which value reaches its final position?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
