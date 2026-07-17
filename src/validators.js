const YT_URL = /^https?:\/\/(www\.|m\.|music\.)?(youtube\.com|youtu\.be)\/[\w\-\?\=\&\/\.]+$/i;

function isValidYouTubeUrl(url) {
  if (typeof url !== 'string') return false;
  if (url.length >= 500) return false;
  return YT_URL.test(url);
}

function sanitizeFilename(name) {
  const cleaned = String(name)
    .replace(/[^\w\s\-\.\(\)\[\]]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 120);
  return cleaned || 'audio';
}

module.exports = { isValidYouTubeUrl, sanitizeFilename };
