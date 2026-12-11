export function validatePortion(input) {
  const name = String(input.name ?? '').trim();
  const unit = String(input.unit ?? '').trim();
  if (!name) return { ok: false, error: 'Name is required.' };
  if (name.length > 40) return { ok: false, error: 'Name must be at most 40 characters.' };
  if (!unit) return { ok: false, error: 'Unit is required.' };
  if (unit.length > 40) return { ok: false, error: 'Unit must be at most 40 characters.' };
  for (const field of ['originalServings', 'desiredServings']) {
    const value = Number(input[field]);
    if (!Number.isInteger(value) || value < 1 || value > 20) {
      return { ok: false, error: 'Servings must be whole numbers from 1 to 20.' };
    }
  }
  const quantity = Number(input.quantity);
  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 10000) {
    return { ok: false, error: 'Quantity must be greater than 0 and at most 10000.' };
  }
  return { ok: true, value: { name, unit, quantity,
    originalServings: Number(input.originalServings), desiredServings: Number(input.desiredServings) } };
}
