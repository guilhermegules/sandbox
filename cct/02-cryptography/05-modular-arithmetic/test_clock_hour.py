import unittest

from clock_hour import clock_hour


class ClockHourTests(unittest.TestCase):
    def test_advances_past_midnight(self):
        hour, elapsed = 23, 4

        result = clock_hour(hour, elapsed)

        self.assertEqual(result, 3)

    def test_moves_back_into_previous_day(self):
        hour, elapsed = 0, -1

        result = clock_hour(hour, elapsed)

        self.assertEqual(result, 23)

    def test_rejects_negative_hour(self):
        hour, elapsed = -1, 1

        with self.assertRaisesRegex(ValueError, "^invalid hour$"):
            clock_hour(hour, elapsed)

    def test_rejects_hour_after_last_hour(self):
        hour, elapsed = 24, 0

        with self.assertRaisesRegex(ValueError, "^invalid hour$"):
            clock_hour(hour, elapsed)
