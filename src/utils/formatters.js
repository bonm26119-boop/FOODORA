/**
 * Format numeric amounts consistently in Ethiopian Birr (ETB).
 * Example: 450 -> "ETB 450"
 */
export function formatETB(amount) {
  const numeric = Number(amount);
  if (Number.isNaN(numeric)) {
    return 'ETB 0';
  }
  return `ETB ${numeric.toLocaleString('en-US', {
    maximumFractionDigits: 0,
  })}`;
}
