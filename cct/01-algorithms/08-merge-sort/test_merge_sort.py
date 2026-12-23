import unittest

from merge_sort import merge_sort


class TestMergeSort(unittest.TestCase):
    def test_duplicates_and_negatives(self):
        values = [3, -1, 3, 0]

        result = merge_sort(values)

        self.assertEqual(result, [-1, 0, 3, 3])

    def test_empty(self):
        values = []

        result = merge_sort(values)

        self.assertEqual(result, [])

    def test_singleton(self):
        values = [5]

        result = merge_sort(values)

        self.assertEqual(result, [5])

    def test_already_sorted(self):
        values = [1, 2, 3]

        result = merge_sort(values)

        self.assertEqual(result, [1, 2, 3])

    def test_reverse_sorted(self):
        values = [3, 2, 1]

        result = merge_sort(values)

        self.assertEqual(result, [1, 2, 3])

    def test_preserves_input(self):
        values = [2, 1]

        merge_sort(values)

        self.assertEqual(values, [2, 1])

    def test_returns_fresh_list(self):
        values = []

        result = merge_sort(values)

        self.assertIsNot(result, values)
