import { validatePortion } from './validate.js';
import { runPortion } from './logic.js';

const form = document.querySelector('#portion-form');
const result = document.querySelector('#result');
const error = document.querySelector('#error');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.textContent = '';
  error.textContent = '';
  const checked = validatePortion(Object.fromEntries(new FormData(form)));
  if (!checked.ok) {
    error.textContent = checked.error;
    return;
  }
  runPortion(checked.value, { result, error });
});
