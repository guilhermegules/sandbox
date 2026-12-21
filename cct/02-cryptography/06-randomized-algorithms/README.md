# Random pivots in quicksort

## Concept

Quicksort chooses a pivot and groups smaller and larger values on either side. It then sorts each group. A random pivot choice can change the sizes of those groups even when the input stays the same.

## Worked example

Start with 1, 2, 3, 4, 5. Choosing 3 leaves two groups of two. Choosing 1 leaves an empty group and a group of four. Both choices take four comparisons in the first pass, but the remaining groups require different amounts of work.

## Try it

If the first pivot is 5, how many values remain on each side?

<details>
<summary>Show answer</summary>

Four values are smaller and none are larger. The next step has one group of four to sort, just as it did with pivot 1.

</details>

## Further reading

[MIT lecture on randomization and quicksort](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/resources/lecture-6-randomization-matrix-multiply-quicksort/). How can pivot choice change the number of comparisons while preserving the sorted result?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
