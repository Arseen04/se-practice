export function scalePortion(value) {
  const amount = value.quantity * value.desiredServings / value.originalServings;
  if (!Number.isFinite(amount)) throw new Error('calculation failed');
  return { name: value.name, amount: amount.toFixed(2), unit: value.unit };
}

export function submitPortion(input, output, calculate = scalePortion) {
  output.result.textContent = '';
  output.error.textContent = '';
  const amount = calculate(input);
  output.result.textContent = `${amount.name}: ${amount.amount} ${amount.unit}`;
}

export function runPortion(input, output, calculate = scalePortion) {
  output.result.textContent = '';
  output.error.textContent = '';
  try {
    submitPortion(input, output, calculate);
  } catch {
    output.result.textContent = '';
    output.error.textContent = 'Could not calculate; check values.';
  }
}
