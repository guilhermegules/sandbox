# Recursion and the factorial base case

## Concept

A recursive call solves a smaller instance. For a nonnegative integer n, multiply n by the factorial of n minus one. The base case returns 1 at zero. Reject negative input because decreasing it would never reach zero. Counting each multiplication as one operation gives O(n) time and O(n) stack space.

## Worked example

Calling `factorial(5)` descends to `factorial(0)`. As calls return, the products are 1, 2, 6, 24 and 120.

## Try it

What would happen to the call for zero if the only stopping point were 1 and negative inputs were rejected?

<details>
<summary>Check your prediction</summary>

Zero would call the function with -1 and trigger an error. The zero base case handles the empty product directly.

</details>

From this topic folder, run the demo and tests.

```bash
python3 -B factorial.py
python3 -B -m unittest -v
```

The demo prints `120`.

## Further reading

Read [Runestone’s Three Laws of Recursion](https://runestone.academy/ns/books/published/pythonds3/Recursion/TheThreeLawsofRecursion.html). What brings each call closer to the base case?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
