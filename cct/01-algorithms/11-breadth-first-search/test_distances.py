import unittest

from distances import distances


class TestDistances(unittest.TestCase):
    def test_shortest_distances(self):
        graph = {'a': ['b', 'c'], 'b': ['c'], 'c': ['a'], 'd': []}

        result = distances(graph, 'a')

        self.assertEqual(result, {'a': 0, 'b': 1, 'c': 1})

    def test_isolated(self):
        graph = {'a': ['b', 'c'], 'b': ['c'], 'c': ['a'], 'd': []}

        result = distances(graph, 'd')

        self.assertEqual(result, {'d': 0})

    def test_missing_start(self):
        graph = {}

        with self.assertRaises(KeyError) as error:
            distances(graph, 'x')

        self.assertEqual(error.exception.args, ('x',))

    def test_missing_neighbor(self):
        graph = {'a': ['z']}

        with self.assertRaises(KeyError) as error:
            distances(graph, 'a')

        self.assertEqual(error.exception.args, ('z',))
