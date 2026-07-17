export function formatDuration(seconds) {
  if (!seconds) return '';
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = n => String(n).padStart(2, '0');
  if (h > 0) return `${h}:${pad(m)}:${pad(s)}`;
  return `${m}:${pad(s)}`;
}

export function filenameFromDisposition(disposition) {
  const match = (disposition || '').match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
  if (!match) return 'audio.mp3';
  try {
    return decodeURIComponent(match[1]);
  } catch (e) {
    return match[1];
  }
}
