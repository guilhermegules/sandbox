import unittest

from quicksort import quicksort


class TestQuicksort(unittest.TestCase):
    def test_duplicates_and_negatives(self):
        values = [3, -1, 3, 0]

        result = quicksort(values)

        self.assertEqual(result, [-1, 0, 3, 3])

    def test_empty(self):
        values = []

        result = quicksort(values)

        self.assertEqual(result, [])

    def test_singleton(self):
        values = [5]

        result = quicksort(values)

        self.assertEqual(result, [5])

    def test_already_sorted(self):
        values = [1, 2, 3]

        result = quicksort(values)

        self.assertEqual(result, [1, 2, 3])

    def test_reverse_sorted(self):
        values = [3, 2, 1]

        result = quicksort(values)

        self.assertEqual(result, [1, 2, 3])

    def test_preserves_input(self):
        values = [2, 1]

        quicksort(values)

        self.assertEqual(values, [2, 1])

    def test_returns_fresh_list(self):
        values = []

        result = quicksort(values)

        self.assertIsNot(result, values)
