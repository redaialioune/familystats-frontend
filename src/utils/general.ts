export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function toNumber(from?: string): number | undefined {
  if (from === undefined) {
    return undefined;
  }
  
  const trimmed = from.trim();
  if (trimmed === "") {
    return undefined;
  }

  const parsed = Number(trimmed);
  if (Number.isNaN(parsed) || String(parsed) !== trimmed) {
    return undefined;
  }

  return parsed;
}

export function roundNum(num: number, precision: number = 2): number {
  const pow = Math.pow(10, precision);
  return Math.round(num * pow) / pow;
}

export function prettifyDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

// removes the issue with back-forward cache
export function bfrecache() {
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    window.location.reload();
  });
}