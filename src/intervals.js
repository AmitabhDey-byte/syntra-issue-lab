function mergeIntervals(intervals) {
  if (!intervals || intervals.length === 0) return [];
  const sorted = intervals.map(pair => pair.slice()).sort((a, b) => a[0] - b[0]);
  const result = [];
  for (const interval of sorted) {
    const current = result[result.length - 1];
    if (!current || current[1] < interval[0]) {
      result.push(interval);
    } else {
      current[1] = Math.max(current[1], interval[1]);
    }
  }
  return result;
}
