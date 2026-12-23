# Representing a graph with lists and matrices

## Concept

An adjacency list stores neighbors per vertex. For V vertices and E edges it uses O(V + E) space. Scanning one list takes time proportional to its length. An adjacency matrix uses O(V²) space and checks a specific edge in O(1) time, but scanning a row takes O(V) time.

## Worked example

Connect A to B and B to C with undirected edges. The lists are `A [B]`, `B [A, C]` and `C [B]`. With columns A, B, C the matrix rows are `[0, 1, 0]`, `[1, 0, 1]` and `[0, 1, 0]`. Each edge appears in both directions.

## Try it

If you add an undirected edge between A and C, which matrix entries change?

<details>
<summary>Check your prediction</summary>

Row A column C and row C column A both become 1.

</details>

## Further reading

Read about adjacency lists in [Princeton’s Undirected Graphs](https://algs4.cs.princeton.edu/41graph/). How many times does each edge appear?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
