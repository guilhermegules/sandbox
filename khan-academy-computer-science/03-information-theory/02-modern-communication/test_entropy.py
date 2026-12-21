import unittest

from entropy import entropy


class EntropyTests(unittest.TestCase):
    def test_two_equally_frequent_characters(self):
        message = "abba"

        bits = entropy(message)

        self.assertEqual(bits, 1.0)

    def test_constant_message(self):
        message = "aaa"

        bits = entropy(message)

        self.assertEqual(bits, 0.0)

    def test_unequal_character_frequencies(self):
        message = "aaab"

        bits = entropy(message)

        self.assertAlmostEqual(bits, 0.811278, places=6)

    def test_rejects_empty_message(self):
        message = ""

        with self.assertRaisesRegex(ValueError, "^empty message$"):
            entropy(message)
