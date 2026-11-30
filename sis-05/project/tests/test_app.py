import unittest

from app import split_bill


class SplitBillBaselineTests(unittest.TestCase):
    def test_equal_split(self):
        self.assertEqual(split_bill(48, 3), 16.0)


if __name__ == "__main__":
    unittest.main()
