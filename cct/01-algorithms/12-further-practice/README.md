# Comparing sorts on nearly sorted data

## Concept

Measure the same operation in each algorithm. Count comparisons of list values, excluding checks of index bounds. Selection sort always scans the remaining suffix. Insertion sort stops as soon as it finds a value that can stay to the left.

## Worked example

For `[1, 2, 4, 3, 5]`, selection sort makes 4 + 3 + 2 + 1 = 10 comparisons. Insertion sort uses one for 2, one for 4, two for 3 and one for 5, totaling 5. Both produce `[1, 2, 3, 4, 5]`.

## Try it

Append 6 to the nearly sorted input. Predict both counts before tracing the passes.

<details>
<summary>Check your prediction</summary>

Selection sort adds five comparisons for a total of 15. Insertion sort compares 6 only with 5, bringing its total to 6.

</details>

## Further reading

Choose an exercise from [Princeton’s sorting chapters](https://algs4.cs.princeton.edu/20sorting/). Can you predict which algorithm makes fewer comparisons before running your Python version?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
