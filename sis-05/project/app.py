"""Split a bill equally from command-line arguments."""

import argparse


def split_bill(total: float, people: int) -> float:
    """Return the amount each person owes."""
    if total < 0:
        raise ValueError("total must not be negative")
    if people <= 0:
        raise ValueError("people must be a positive integer")
    return round(total / people, 2)


def main() -> None:
    parser = argparse.ArgumentParser(description="Split a bill equally.")
    parser.add_argument("total", type=float, help="total bill amount")
    parser.add_argument("people", type=int, help="number of people sharing")
    args = parser.parse_args()
    try:
        share = split_bill(args.total, args.people)
    except ValueError as error:
        parser.error(str(error))
    print(f"Each person owes: {share:.2f}")


if __name__ == "__main__":
    main()
