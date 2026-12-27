# Modern communication from message probabilities to reliable signals

## Concept

This lesson accompanies [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

### 1. Message spaces and entropy

A transmitter sending two symbols per second has a symbol rate of two baud. If each symbol is A or B, one second allows four messages, AA, AB, BA and BB. The number of choices alone does not tell us how hard a message is to predict.

Shannon entropy measures average uncertainty in bits. For each outcome with probability `p`, multiply its surprise, `log2(1 / p)`, by `p`. Add these contributions. A certain outcome has zero surprise.

### 2. Markov chains

A simple Markov model uses the current character to predict the next. In `ababa`, both occurrences of b lead to a. The estimated probability of a given b is therefore 1, even though a occupies only three of the five positions. A text predictor can learn such transitions by counting adjacent pairs.

### 3. Compression

Source coding assigns bit strings to symbols. Suppose A appears half the time and B and C each appear a quarter of the time. Assign A the code `0`, B the code `10` and C the code `11`. A decoder knows to read a second bit only after a leading 1. This averages 1.5 bits per symbol, saving half a bit compared with a fixed two bit code.

### 4. Channel capacity and error correction

A spacecraft sends weak radio signals that noise can obscure. Channel capacity is the highest rate at which information can be transmitted with arbitrarily small error probability under the channel model. Error correction adds predictable redundancy. For example, sending `111` for a single 1 lets the receiver recover that bit from `101` by majority vote, at the cost of three transmissions.

## Worked example

Estimate character probabilities from `abba`. Both a and b occur twice in four positions. Each has probability 0.5 and surprise 1 bit. Their weighted contributions add to `0.5 × 1 + 0.5 × 1 = 1.0` bit per character. This estimate uses counts alone, so rearranging the letters leaves it unchanged.

From this topic folder, run the demo and tests.

```sh
python3 -B entropy.py
python3 -B -m unittest -v
```

The demo prints `1.0`.

## Try it

If the message changes to `aaab`, will the entropy rise, fall or stay the same?

<details>
<summary>Check your prediction</summary>

It falls. The probabilities are now 0.75 and 0.25. The weighted surprises are about 0.311278 and 0.5, giving 0.811278 bits per character. Guessing a now succeeds three times in four.

</details>

## Further reading

* **Message spaces and entropy.** Read [MIT’s first lecture on entropy](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/pages/lecture-notes/). Which probabilities make two possible messages hardest to predict?
* **Markov chains.** Read chapter 1 of [Markov Chains and Mixing Times](https://www.stat.berkeley.edu/~aldous/260-FMIE/Levin-Peres-Wilmer.pdf#page=19). How does the current state select the probabilities for the next step?
* **Compression.** Compare lectures 5 and 6 in [MIT’s Information Theory notes](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/pages/lecture-notes/). Why does shortening the most common code save more bits?
* **Channel capacity and error correction.** Read lecture 8 in [MIT’s notes on noisy channels](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/pages/lecture-notes/). How can extra bits help a receiver recover a damaged message?

[Course index](../../README.md)
