# Ciphers and shared keys

## Concept

A cipher is a rule for transforming a message. A key determines which transformation the rule applies. In symmetric encryption, both parties use the same secret key.

## Worked example

Two archive offices exchange a confidential inventory. The sending office encrypts the inventory with their shared key. The receiving office uses its copy of that key to read the inventory.

## Try it

The receiving office knows the cipher but has yet to receive the key. Can it complete the planned exchange?

<details>
<summary>Show answer</summary>

No. The office still needs the shared secret to decrypt the inventory.

</details>

## Further reading

[NIST on symmetric key cryptography](https://csrc.nist.gov/glossary/term/symmetric_key_cryptography). What must both offices keep secret even when the cipher is public?

Course source, [Khan Academy Computer Science](https://www.khanacademy.org/computing/computer-science).

[Course index](../../README.md)
