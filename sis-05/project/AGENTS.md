# Agent instructions

## Purpose
Splitwise Lite divides a command-line bill equally between a specified number of people.

## Architecture
`app.py` defines `split_bill(total, people)` and the `argparse` command-line entry point. `tests/test_app.py` contains the automated tests. `README.md` documents setup, run and test commands.

## Setup
Python 3.9 or newer is required. The project uses only the Python standard library; there is no install step.

## Safe commands
Run from `sis-05/project/`:
- Test: `python -m unittest discover -s tests -v`
- Lint: no linter is configured; do not report a lint command as passing.
- Type check: no type checker is configured.
- Build: no build step is needed for this interpreted Python program.
- Run: `python app.py 48 3`
- Syntax check: `python -m compileall -q app.py tests`

## Coding conventions
Use standard-library Python, four-space indentation, descriptive snake_case names, short docstrings for public functions, and keep calculation logic separate from CLI parsing. Do not add dependencies for this small tool without review.

## Test expectations
Add or update a focused `unittest` test for each behavior change. Run the full test command and the documented example before considering a change done. Review the complete diff.

## Forbidden actions
- Never commit secrets, credentials, tokens, or private data.
- Never deploy or publish to production.
- Never run destructive commands or delete project data without explicit human review.
- Never change dependencies without review and human approval.
