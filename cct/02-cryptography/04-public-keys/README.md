# Public keys and private keys

## Concept

An asymmetric system assigns different roles to two related keys. The owner can share the public key widely and keeps the private key secret. The roles depend on the purpose of the key pair.

## Worked example

A publisher signs a new edition with a private signing key. Readers use the publisher’s verified public key to check the signature. For a separate encryption key pair, a sender encrypts for the recipient with the public key and the recipient decrypts with the private key.

## Try it

Can a library check the publisher’s signature without receiving a shared secret?

<details>
<summary>Show answer</summary>

Yes. The library needs the publisher’s authentic public verification key. The private signing key stays with the publisher.

</details>

## Further reading

[NIST on asymmetric key algorithms](https://csrc.nist.gov/glossary/term/asymmetric_key_algorithm). Which key can appear in a public directory, and how does that differ from a symmetric key?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
