export async function getInfo(url) {
  const res = await fetch('/api/info', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erro');
  return data;
}

export async function getDownload(url, quality) {
  const target = `/api/download?url=${encodeURIComponent(url)}&quality=${quality}`;
  const res = await fetch(target);
  if (!res.ok) {
    let msg = 'Erro no download';
    try {
      const j = await res.json();
      msg = j.error || msg;
    } catch (e) {}
    throw new Error(msg);
  }
  return res;
}
