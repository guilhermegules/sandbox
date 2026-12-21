# Insertion sort and the sorted prefix

## Concept

Grow a sorted prefix by shifting larger values right to open a slot. Equal values keep their order because only strictly larger values move. Sorted input takes Theta(n) time and reverse order with distinct values takes Theta(n²). The copy uses O(n) space, with O(1) further storage.

## Worked example

In `[3, -1, 3, 0]`, insert -1 before 3. The next 3 stays beside its equal. To insert 0, shift both threes right and stop at -1, giving `[-1, 0, 3, 3]`.

## Try it

How many shifts does `[1, 2, 4, 3, 5]` need?

<details>
<summary>Check your prediction</summary>

One. Only 4 shifts right to make room for 3.

</details>

From this topic folder, run the demo and tests.

```bash
python3 -B insertion_sort.py
python3 -B -m unittest -v
```

The demo prints `[-1, 0, 3, 3]`.

## Further reading

Find the insertion sort animation in [Princeton’s Elementary Sorts](https://algs4.cs.princeton.edu/21elementary/). Why does this method work well on nearly sorted lists?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
