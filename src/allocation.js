function allocateCents(total, weights) {
  if (!Number.isSafeInteger(total) || total < 0 || !Array.isArray(weights) || weights.length === 0 || weights.some(weight => !Number.isSafeInteger(weight) || weight <= 0)) return null;
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map(weight => Math.round(total * weight / sum));
}
