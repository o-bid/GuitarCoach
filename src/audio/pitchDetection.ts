/** Detecção de pitch por autocorrelação. Retorna frequência em Hz ou -1. */
export function autoCorrelate(buffer: Float32Array, sampleRate: number): number {
  const size = buffer.length;
  // RMS para silêncio.
  let rms = 0;
  for (let i = 0; i < size; i++) rms += buffer[i] * buffer[i];
  rms = Math.sqrt(rms / size);
  if (rms < 0.01) return -1;

  // Recorta extremos.
  let start = 0;
  let end = size - 1;
  const threshold = 0.2;
  while (start < size / 2 && Math.abs(buffer[start]) < threshold) start++;
  while (end > size / 2 && Math.abs(buffer[end]) < threshold) end--;
  const trimmed = buffer.slice(start, end);
  const n = trimmed.length;
  if (n < 2) return -1;

  const c = new Float32Array(n);
  for (let lag = 0; lag < n; lag++) {
    let sum = 0;
    for (let i = 0; i < n - lag; i++) sum += trimmed[i] * trimmed[i + lag];
    c[lag] = sum;
  }

  // Encontra primeiro pico após cair.
  let d = 0;
  while (d + 1 < n && c[d] > c[d + 1]) d++;
  let maxValue = -1;
  let maxIndex = -1;
  for (let i = d; i < n; i++) {
    if (c[i] > maxValue) { maxValue = c[i]; maxIndex = i; }
  }
  if (maxIndex <= 0) return -1;

  // Interpolação parabólica.
  const x1 = c[maxIndex - 1] ?? c[maxIndex];
  const x2 = c[maxIndex];
  const x3 = c[maxIndex + 1] ?? c[maxIndex];
  const a = (x1 + x3 - 2 * x2) / 2;
  const b = (x3 - x1) / 2;
  const shift = a ? -b / (2 * a) : 0;
  const period = maxIndex + shift;
  if (period <= 0) return -1;
  return sampleRate / period;
}
