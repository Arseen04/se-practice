"""Split a bill equally from command-line arguments."""

import argparse


def split_bill(total: float, people: int) -> float:
    """Return the amount each person owes."""
    return round(total / people, 2)


def main() -> None:
    parser = argparse.ArgumentParser(description="Split a bill equally.")
    parser.add_argument("total", type=float, help="total bill amount")
    parser.add_argument("people", type=int, help="number of people sharing")
    args = parser.parse_args()
    print(f"Each person owes: {split_bill(args.total, args.people):.2f}")


if __name__ == "__main__":
    main()
