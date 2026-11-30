import unittest

from app import split_bill


class SplitBillBaselineTests(unittest.TestCase):
    def test_equal_split(self):
        self.assertEqual(split_bill(48, 3), 16.0)


class RiskMitigationTests(unittest.TestCase):
    def test_R1_rejects_zero_people(self):
        with self.assertRaisesRegex(ValueError, "people must be a positive integer"):
            split_bill(10, 0)


    def test_R2_rejects_negative_total(self):
        with self.assertRaisesRegex(ValueError, "total must not be negative"):
            split_bill(-10, 2)


if __name__ == "__main__":
    unittest.main()
