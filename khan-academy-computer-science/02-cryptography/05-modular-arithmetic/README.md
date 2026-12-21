# Modular arithmetic on a clock

## Concept

Modular arithmetic groups numbers by their remainder after division by a positive number called the modulus. On a 24 hour clock, each full day brings the display back to the same hour.

## Worked example

Start at hour 23 and move forward 4 hours. The sum is 27. Remove one full day of 24 hours and the clock shows 3. In Python, `27 % 24` gives that remainder.

Run the demo and tests from this topic folder.

```bash
python3 -B clock_hour.py
python3 -B -m unittest -v
```

The demo prints `3`.

## Try it

What hour appears if you move back one hour from hour 0?

<details>
<summary>Show answer</summary>

The display shows 23. Adding one full day to negative one gives 23, the equivalent hour in the range 0 through 23.

</details>

## Further reading

[Mathematics LibreTexts introduction to congruences](https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/Yet_Another_Introductory_Number_Theory_Textbook_-_Cryptology_Emphasis_%28Poritz%29/02%3A_Congruences/2.01%3A_Introduction_to_Congruences). Why do 3 and 15 mark the same position on a 12 hour clock but different hours on a 24 hour clock?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
