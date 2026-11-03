export function countdown(target: string, now = Date.now()) {
  const timestamp = Date.parse(target);
  if (!Number.isFinite(timestamp)) throw new Error('Invalid countdown target');
  const total = Math.max(0, Math.ceil((timestamp - now) / 1000));
  return { arrived: now >= timestamp, values: [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60] };
}
