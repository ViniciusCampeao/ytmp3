const { spawn } = require('child_process');

function fetchVideoInfo(url) {
  return new Promise((resolve, reject) => {
    const proc = spawn('yt-dlp', [
      '--dump-json',
      '--no-playlist',
      '--no-warnings',
      '--skip-download',
      url
    ]);

    let out = '';
    let err = '';

    proc.stdout.on('data', chunk => { out += chunk; });
    proc.stderr.on('data', chunk => { err += chunk; });

    proc.on('close', code => {
      if (code !== 0) {
        return reject(new Error(err.slice(0, 500) || 'yt-dlp failed'));
      }
      try {
        resolve(JSON.parse(out));
      } catch (e) {
        reject(new Error('invalid yt-dlp output'));
      }
    });

    proc.on('error', reject);
  });
}

function fetchTitle(url) {
  return new Promise((resolve, reject) => {
    const proc = spawn('yt-dlp', [
      '--get-title',
      '--no-playlist',
      '--no-warnings',
      url
    ]);

    let out = '';
    let err = '';

    proc.stdout.on('data', chunk => { out += chunk; });
    proc.stderr.on('data', chunk => { err += chunk; });

    proc.on('close', code => {
      if (code !== 0) {
        return reject(new Error(err.slice(0, 500) || 'yt-dlp failed'));
      }
      resolve(out.trim());
    });

    proc.on('error', reject);
  });
}

function streamAudio(url, quality, res) {
  const ytdlp = spawn('yt-dlp', [
    '-f', 'bestaudio/best',
    '--no-playlist',
    '--no-warnings',
    '-o', '-',
    url
  ]);

  const ffmpeg = spawn('ffmpeg', [
    '-i', 'pipe:0',
    '-vn',
    '-ab', `${quality}k`,
    '-ar', '44100',
    '-f', 'mp3',
    '-loglevel', 'error',
    'pipe:1'
  ]);

  ytdlp.stdout.pipe(ffmpeg.stdin).on('error', () => {});
  ffmpeg.stdout.pipe(res).on('error', () => {});

  ytdlp.stderr.on('data', d => console.error('[yt-dlp]', d.toString().slice(0, 300)));
  ffmpeg.stderr.on('data', d => console.error('[ffmpeg]', d.toString().slice(0, 300)));

  const cleanup = () => {
    try { ytdlp.kill('SIGKILL'); } catch (e) {}
    try { ffmpeg.kill('SIGKILL'); } catch (e) {}
  };

  ffmpeg.on('close', code => {
    if (code !== 0 && !res.headersSent) res.status(500).end();
    cleanup();
  });
  ytdlp.on('error', cleanup);
  ffmpeg.on('error', cleanup);

  return cleanup;
}

module.exports = { fetchVideoInfo, fetchTitle, streamAudio };
