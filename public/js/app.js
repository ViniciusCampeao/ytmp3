import { getInfo, getDownload } from './api.js';
import { formatDuration, filenameFromDisposition } from './format.js';

const el = id => document.getElementById(id);

const urlInput = el('url');
const fetchBtn = el('fetch');
const downloadBtn = el('download');
const preview = el('preview');
const status = el('status');
const qualitySel = el('quality');

let currentUrl = null;

function showStatus(msg, type = 'info') {
  status.className = 'visible ' + type;
  status.textContent = msg;
}

function hideStatus() {
  status.className = '';
}

function renderInfo(data) {
  el('thumb').src = data.thumbnail || '';
  el('title').textContent = data.title || '';
  el('uploader').textContent = data.uploader ? '👤 ' + data.uploader : '';
  el('duration').textContent = data.duration ? '⏱ ' + formatDuration(data.duration) : '';
}

function saveBlob(blob, filename) {
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

async function onFetch() {
  const url = urlInput.value.trim();
  if (!url) return;

  hideStatus();
  preview.classList.remove('visible');
  fetchBtn.disabled = true;
  fetchBtn.innerHTML = '<span class="spinner"></span>';

  try {
    const data = await getInfo(url);
    renderInfo(data);
    currentUrl = url;
    preview.classList.add('visible');
  } catch (err) {
    showStatus(err.message || 'Erro ao buscar vídeo', 'error');
  } finally {
    fetchBtn.disabled = false;
    fetchBtn.textContent = 'Buscar';
  }
}

async function onDownload() {
  if (!currentUrl) return;

  downloadBtn.disabled = true;
  downloadBtn.innerHTML = '<span class="spinner"></span>Processando...';
  showStatus('Baixando e convertendo... isso pode levar alguns segundos.', 'info');

  try {
    const res = await getDownload(currentUrl, qualitySel.value);
    const filename = filenameFromDisposition(res.headers.get('Content-Disposition'));
    const blob = await res.blob();
    saveBlob(blob, filename);
    showStatus('✓ Download concluído', 'success');
  } catch (err) {
    showStatus(err.message || 'Erro no download', 'error');
  } finally {
    downloadBtn.disabled = false;
    downloadBtn.textContent = 'Baixar MP3';
  }
}

fetchBtn.addEventListener('click', onFetch);
downloadBtn.addEventListener('click', onDownload);
urlInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') onFetch();
});
