import unittest

from binary_search import binary_search


class TestBinarySearch(unittest.TestCase):
    def test_finds_index_0(self):
        values = [3, 8, 12, 17, 23, 31, 42]

        result = binary_search(values, 3)

        self.assertEqual(result, 0)

    def test_finds_index_1(self):
        values = [3, 8, 12, 17, 23, 31, 42]

        result = binary_search(values, 8)

        self.assertEqual(result, 1)

    def test_finds_index_2(self):
        values = [3, 8, 12, 17, 23, 31, 42]

        result = binary_search(values, 12)

        self.assertEqual(result, 2)

    def test_finds_index_3(self):
        values = [3, 8, 12, 17, 23, 31, 42]

        result = binary_search(values, 17)

        self.assertEqual(result, 3)

    def test_finds_index_4(self):
        values = [3, 8, 12, 17, 23, 31, 42]

        result = binary_search(values, 23)

        self.assertEqual(result, 4)

    def test_finds_index_5(self):
        values = [3, 8, 12, 17, 23, 31, 42]

        result = binary_search(values, 31)

        self.assertEqual(result, 5)

    def test_finds_index_6(self):
        values = [3, 8, 12, 17, 23, 31, 42]

        result = binary_search(values, 42)

        self.assertEqual(result, 6)

    def test_absent(self):
        values = [3, 8, 12, 17, 23, 31, 42]

        result = binary_search(values, 20)

        self.assertIsNone(result)

    def test_empty(self):
        values = []

        result = binary_search(values, 20)

        self.assertIsNone(result)

    def test_either_duplicate(self):
        values = [3, 8, 8, 12]

        result = binary_search(values, 8)

        self.assertIn(result, (1, 2))
