import unittest

from signal_units import signal_units


class SignalUnitsTests(unittest.TestCase):
    def test_counts_the_gap_between_marks(self):
        symbol = ".-"

        duration = signal_units(symbol)

        self.assertEqual(duration, 5)

    def test_single_dot_has_no_trailing_gap(self):
        symbol = "."

        duration = signal_units(symbol)

        self.assertEqual(duration, 1)

    def test_rejects_empty_symbol(self):
        symbol = ""

        with self.assertRaisesRegex(ValueError, "^invalid marks$"):
            signal_units(symbol)

    def test_rejects_non_mark_among_marks(self):
        symbol = ".x-"

        with self.assertRaisesRegex(ValueError, "^invalid marks$"):
            signal_units(symbol)
