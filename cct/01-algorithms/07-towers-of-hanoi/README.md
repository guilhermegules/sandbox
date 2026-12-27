# Moving three disks in the Towers of Hanoi

## Concept

Move one top disk at a time, always keeping smaller disks above larger ones. To move n disks, park the top n minus one on the spare peg, move the largest, then bring the parked stack across. Zero disks require no moves. Printing moves as you go takes Theta(2ⁿ) time and O(n) stack space.

## Worked example

Move from A to C using B. Disk 1 is smallest.

1. Move disk 1 from A to C.
2. Move disk 2 from A to B.
3. Move disk 1 from C to B.
4. Move disk 3 from A to C.
5. Move disk 1 from B to A.
6. Move disk 2 from B to C.
7. Move disk 1 from A to C.

## Try it

How many moves would four disks take?

<details>
<summary>Check your prediction</summary>

Fifteen. Each transfer of three disks costs seven moves, with one move of disk 4 between them.

</details>

## Further reading

Follow [Runestone’s disk puzzle](https://runestone.academy/ns/books/published/pythonds/Recursion/TowerofHanoi.html). What needs to happen before you can move the largest disk?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
