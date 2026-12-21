# Describing growth with O, Omega and Theta

## Concept

Count operations as input size n grows. Big O gives an eventual upper bound up to a constant factor. Omega gives a lower bound, and Theta gives both. Apply each bound to a specific quantity, such as worst case probes or peak memory.

## Worked example

A scan for a missing value takes 8 probes in 8 items and 16 in 16 items, so its worst case is Theta(n). Binary search on sorted data grows from at most 4 probes to 5, giving Theta(log n). Both iterative searches use O(1) extra space.

## Try it

Can a cost of 3n + 2 be both O(n²) and Omega(n)?

<details>
<summary>Check your prediction</summary>

Yes. For n at least 1, the cost lies between 3n and 5n, so Theta(n) is tight. The quadratic upper bound also holds.

</details>

## Further reading

Read [Harvard’s CS50 notes on algorithms](https://cs50.harvard.edu/x/2024/notes/3/). How does doubling the input affect linear and binary search?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
