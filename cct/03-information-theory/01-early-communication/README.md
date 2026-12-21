# Early communication from written signs to timed pulses

## Concept

This lesson accompanies [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

### 1. Writing systems

Early alphabet makers adapted Egyptian signs to represent sounds in their own language. A picture could stand for the first sound of the word for the object. A small set of signs could then spell many words.

The Rosetta Stone records one decree in three scripts, Egyptian hieroglyphs, Demotic and Greek. Scholars could read the Greek text. They used names such as Ptolemy to match groups of signs across scripts and test possible sound values.

### 2. Telegraphs and Morse code

A visual telegraph operator watched the arms of a distant tower and copied their position for the next tower. An electric telegraph carried the signal along a wire. Closing a key sent current through a coil, turning its iron core into an electromagnet. The magnet pulled a lever that marked moving paper. Releasing the key left a gap.

In international Morse code a dot lasts one unit and a dash lasts three. Silence lasts one unit between marks in a letter, three between letters and seven between words.

### 3. Encoding and decision trees

Start at the root of a tree. Move left for a dot and right for a dash. Each mark gives a binary decision. A letter gap tells you when to read the current node and start again. This matters because the path to E is also the start of the path to A.

## Worked example

To send A, hold the key for one unit, release it for one and hold it for three. The receiver follows the dot to E, then the dash to A. The letter takes `1 + 1 + 3 = 5` units before any following gap.

From this topic folder, run the demo and tests.

```sh
python3 -B signal_units.py
python3 -B -m unittest -v
```

The demo prints `5`.

## Try it

What will the receiver read if the gap between the dot and dash grows to three units?

<details>
<summary>Check your prediction</summary>

The receiver reads E and T. The longer gap ends E, so the dash starts at the root and selects T.

</details>

## Further reading

* **Writing systems.** Find the Rosetta Stone in the [British Museum guide to hieroglyphs](https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf). How could a royal name in Greek help identify Egyptian signs?
* **Telegraphs and Morse code.** Explore [Samuel Morse’s papers at the Library of Congress](https://www.loc.gov/collections/samuel-morse-papers/articles-and-essays/collection-highlights/invention-of-the-telegraph/). How did a sender’s key movement become a written record?
* **Encoding and decision trees.** Read lecture 6 in [MIT’s Information Theory notes](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/pages/lecture-notes/). How can a decoder tell when a path identifies a complete symbol?

[Course index](../../README.md)
