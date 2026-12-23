import unittest

from factorial import factorial


class TestFactorial(unittest.TestCase):
    def test_five(self):
        n = 5

        result = factorial(n)

        self.assertEqual(result, 120)

    def test_zero(self):
        n = 0

        result = factorial(n)

        self.assertEqual(result, 1)

    def test_negative(self):
        n = -1

        with self.assertRaises(ValueError) as error:
            factorial(n)

        self.assertEqual(error.exception.args, ('negative input',))
