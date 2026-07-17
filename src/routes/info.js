const { Router } = require('express');
const { isValidYouTubeUrl } = require('../validators');
const { fetchVideoInfo } = require('../ytdlp');

const router = Router();

router.post('/info', async (req, res) => {
  const { url } = req.body || {};

  if (!isValidYouTubeUrl(url)) {
    return res.status(400).json({ error: 'URL inválida' });
  }

  try {
    const info = await fetchVideoInfo(url);
    res.json({
      title: info.title,
      thumbnail: info.thumbnail,
      duration: info.duration,
      uploader: info.uploader || info.channel,
      viewCount: info.view_count
    });
  } catch (err) {
    console.error('[info]', err.message);
    res.status(500).json({ error: 'Não foi possível obter as informações do vídeo' });
  }
});

module.exports = router;
