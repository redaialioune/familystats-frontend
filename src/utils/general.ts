export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function toNumber(from: string): number | undefined {
  const parsed = Number.parseInt(from, 10);
  if (Number.isNaN(parsed) || String(parsed) !== from.trim()) {
    return undefined;
  }

  return parsed;
}

export function roundNum(num: number, precision: number = 2): number {
  const pow = Math.pow(10, precision);
  return Math.round(num * pow) / pow;
}