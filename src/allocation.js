function allocateCents(total, weights) {
  if (!Number.isSafeInteger(total) || total < 0 || total > 1000000 || !Array.isArray(weights) || weights.length === 0 || weights.length > 100 || weights.some(weight => !Number.isSafeInteger(weight) || weight <= 0 || weight > 1000)) return null;

  const sum = weights.reduce((a, b) => a + b, 0);

  const items = weights.map((weight, index) => {
    const exact = total * weight;
    const floor = Math.floor(exact / sum);
    const remainder = exact % sum;
    return { index, floor, remainder };
  });

  const totalFloor = items.reduce((acc, item) => acc + item.floor, 0);
  let remainderCents = total - totalFloor;

  items.sort((a, b) => {
    if (b.remainder !== a.remainder) {
      return b.remainder - a.remainder;
    }
    return a.index - b.index;
  });

  const result = new Array(weights.length);
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    let allocated = item.floor;
    if (remainderCents > 0) {
      allocated += 1;
      remainderCents -= 1;
    }
    result[item.index] = allocated;
  }

  return result;
}
