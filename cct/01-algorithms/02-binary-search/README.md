# Binary search with half-open bounds

## Concept

In ascending data, a middle value rules out one side of the search. Keep candidate indices in `[low, high)`, including low and excluding high. Each miss at least halves the remaining count. Worst case time is O(log n), with O(1) extra space. Even 1023 items need at most ten probes, since 1023 equals 2¹⁰ minus 1.

## Worked example

In `[3, 8, 12, 17, 23, 31, 42]`, look for 23. Probe 17, 31, 23 at indices 3, 5, 4 and return 4. For 20 the probes are also 17, 31, 23. The bounds shrink from `[0, 7)` to `[4, 7)`, then `[4, 5)`, then `[4, 4)`. The empty interval gives `None`. The insertion index for 20 is 4, just before 23.

## Try it

Which index does the first probe hit for 8 in `[3, 8, 8, 12]`?

<details>
<summary>Check your prediction</summary>

Index 2. Either 1 or 2 satisfies the search contract.

</details>

From this topic folder, run the demo and tests.

```bash
python3 -B binary_search.py
python3 -B -m unittest -v
```

The demo prints `4`.

## Further reading

Follow [Runestone’s Python example](https://runestone.academy/ns/books/published/pythonds3/SortSearch/TheBinarySearch.html). Why must the list be sorted?

Read about [bisect_left](https://docs.python.org/3/library/bisect.html). Why would you check the value at an insertion index before reporting a match?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
