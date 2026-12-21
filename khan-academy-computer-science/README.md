# Computer science theory

This study guide follows [Khan Academy’s computer science course](https://www.khanacademy.org/computing/computer-science).

You can study the lessons and run the examples offline with Python 3.14. All examples use the standard library. The linked readings and videos need an internet connection.

Start with the worked example in each lesson. Predict the answer to the practice question before you reveal it. In lessons with Python code, try changing the input and predicting the output.

For example, open a terminal in the binary search lesson directory, `01-algorithms/02-binary-search`. Run the example, then run its tests.

```bash
python3 -B binary_search.py
python3 -B -m unittest -v
```

To check the whole course, run this from the repository root.

```bash
set -eu
cd khan-academy-computer-science
for test in */*/test_*.py; do
  module=$(basename "$test")
  (cd "$(dirname "$test")" && python3 -B -m unittest -v && python3 -B "${module#test_}")
done
python3 -B -m unittest -v test_course
```

## 1. Algorithms

1. **[Route finding](01-algorithms/01-introduction/README.md).** Read lecture 15 in [MIT’s Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2008/pages/lecture-notes/). How would you represent the distance between two cities?
2. **[Binary search](01-algorithms/02-binary-search/README.md).** Follow [Runestone’s Python example](https://runestone.academy/ns/books/published/pythonds3/SortSearch/TheBinarySearch.html). Why must the list be sorted?
3. **[Growth rates and asymptotic notation](01-algorithms/03-growth-rates/README.md).** Read [Harvard’s CS50 notes on algorithms](https://cs50.harvard.edu/x/2024/notes/3/). How does doubling the input affect linear and binary search?
4. **[Selection sort](01-algorithms/04-selection-sort/README.md).** Trace the first pass in [Princeton’s Elementary Sorts](https://algs4.cs.princeton.edu/21elementary/). Which value reaches its final position?
5. **[Insertion sort](01-algorithms/05-insertion-sort/README.md).** Find the insertion sort animation in [Princeton’s Elementary Sorts](https://algs4.cs.princeton.edu/21elementary/). Why does this method work well on nearly sorted lists?
6. **[Recursion](01-algorithms/06-recursion/README.md).** Read [Runestone’s Three Laws of Recursion](https://runestone.academy/ns/books/published/pythonds3/Recursion/TheThreeLawsofRecursion.html). What brings each call closer to the base case?
7. **[Towers of Hanoi](01-algorithms/07-towers-of-hanoi/README.md).** Follow [Runestone’s disk puzzle](https://runestone.academy/ns/books/published/pythonds/Recursion/TowerofHanoi.html). What needs to happen before you can move the largest disk?
8. **[Merge sort](01-algorithms/08-merge-sort/README.md).** Study [Princeton’s merge diagrams](https://algs4.cs.princeton.edu/22mergesort/). How can you combine two sorted lists by comparing only their first remaining values?
9. **[Quicksort](01-algorithms/09-quicksort/README.md).** Trace [Princeton’s partitioning example](https://algs4.cs.princeton.edu/23quicksort/). Where can smaller values appear after the pivot is in place?
10. **[Graph representation](01-algorithms/10-graph-representation/README.md).** Read about adjacency lists in [Princeton’s Undirected Graphs](https://algs4.cs.princeton.edu/41graph/). How many times does each edge appear?
11. **[Breadth-first search](01-algorithms/11-breadth-first-search/README.md).** Follow the queue in [Open Data Structures, Graph Traversal](https://opendatastructures.org/ods-python/12_3_Graph_Traversal.html). Why does the search find a path with the fewest edges?
12. **[Further practice](01-algorithms/12-further-practice/README.md).** Choose an exercise from [Princeton’s sorting chapters](https://algs4.cs.princeton.edu/20sorting/). Can you predict which algorithm makes fewer comparisons before running your Python version?

## 2. Cryptography

1. **[Early cryptography](02-cryptography/01-early-cryptography/README.md).** Read [MIT Press Reader’s history of cryptography](https://thereader.mitpress.mit.edu/a-history-of-cryptography-from-the-spartans-to-the-fbi/). What problem did messengers face when carrying private correspondence?
2. **[Ciphers and keys](02-cryptography/02-ciphers-and-keys/README.md).** Read the [NIST definition of symmetric cryptography](https://csrc.nist.gov/glossary/term/symmetric_key_cryptography). What must the sender and recipient share?
3. **[Historical context for Cryptography Challenge 101](02-cryptography/03-challenge-history/README.md).** Explore the [Computer History Museum’s Enigma timeline](https://www.computerhistory.org/tdih/July/15/). How did machines change the way people handled secret messages?
4. **[Public keys](02-cryptography/04-public-keys/README.md).** Compare [NIST’s definition of an asymmetric algorithm](https://csrc.nist.gov/glossary/term/asymmetric_key_algorithm) with the symmetric model. Which key can you publish?
5. **[Modular arithmetic](02-cryptography/05-modular-arithmetic/README.md).** Read [Introduction to Congruences on Mathematics LibreTexts](https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/Yet_Another_Introductory_Number_Theory_Textbook_-_Cryptology_Emphasis_%28Poritz%29/02%3A_Congruences/2.01%3A_Introduction_to_Congruences). Why do 3 and 15 point to the same hour on a clock?
6. **[Randomized algorithms](02-cryptography/06-randomized-algorithms/README.md).** Watch [MIT’s lecture on randomization](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/resources/lecture-6-randomization-matrix-multiply-quicksort/). How can a random pivot change the work quicksort does on the same input?

## 3. Information theory

1. **[Early communication](03-information-theory/01-early-communication/README.md).**
   * **Writing systems.** Find the Rosetta Stone in the [British Museum’s guide to hieroglyphs](https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf). How did three scripts help readers interpret the same decree?
   * **Telegraphs and Morse code.** Explore [Samuel Morse’s papers at the Library of Congress](https://www.loc.gov/collections/samuel-morse-papers/articles-and-essays/collection-highlights/invention-of-the-telegraph/). How did a signal become a written message?
   * **Encoding and decision trees.** Read lecture 6 in [MIT’s Information Theory notes](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/pages/lecture-notes/). How does a path through a binary tree represent a symbol?
2. **[Modern communication](03-information-theory/02-modern-communication/README.md).**
   * **Message spaces and entropy.** Start with [MIT’s first lecture on entropy](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/pages/lecture-notes/). If two messages are possible, how does their probability affect uncertainty?
   * **Markov chains.** Read chapter 1 of [Markov Chains and Mixing Times](https://www.stat.berkeley.edu/~aldous/260-FMIE/Levin-Peres-Wilmer.pdf#page=19). How does the current state determine the probabilities of the next state?
   * **Compression.** Compare lectures 5 and 6 in [MIT’s Information Theory notes](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/pages/lecture-notes/). Why give shorter codes to more frequent symbols?
   * **Channel capacity and error correction.** Begin with lecture 8 in [MIT’s notes on noisy channels](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/pages/lecture-notes/). How can sending extra bits make a message more reliable?
