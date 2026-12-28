function mergeIntervals(intervals) {
  if (!Array.isArray(intervals) || intervals.length === 0) return [];
  const sorted = intervals.map(pair => pair.slice()).sort((a, b) => a[0] - b[0]);
  const result = [];
  for (const interval of sorted) {
    if (result.length === 0) {
      result.push(interval.slice());
    } else {
      const last = result[result.length - 1];
      if (last[1] < interval[0]) {
        result.push(interval.slice());
      } else {
        last[1] = Math.max(last[1], interval[1]);
      }
    }
  }
  return result;
}