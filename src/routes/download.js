const { Router } = require('express');
const { isValidYouTubeUrl, sanitizeFilename } = require('../validators');
const { fetchTitle, streamAudio } = require('../ytdlp');
const { ALLOWED_QUALITIES, DEFAULT_QUALITY } = require('../config');

const router = Router();

router.get('/download', async (req, res) => {
  const url = req.query.url;
  const quality = ALLOWED_QUALITIES.includes(req.query.quality)
    ? req.query.quality
    : DEFAULT_QUALITY;

  if (!isValidYouTubeUrl(url)) {
    return res.status(400).json({ error: 'URL inválida' });
  }

  let title;
  try {
    title = await fetchTitle(url);
  } catch (err) {
    console.error('[download] title', err.message);
    return res.status(500).json({ error: 'Erro ao processar vídeo' });
  }

  const filename = sanitizeFilename(title);
  const encoded = encodeURIComponent(filename);
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="${filename}.mp3"; filename*=UTF-8''${encoded}.mp3`
  );
  res.setHeader('Cache-Control', 'no-store');

  const cleanup = streamAudio(url, quality, res);
  req.on('close', cleanup);
});

module.exports = router;
