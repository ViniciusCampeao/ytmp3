# ytmp3

Conversor YouTube → MP3 com streaming direto (não salva em disco).

## Stack

- Node.js + Express
- yt-dlp + ffmpeg (pipeline via streams)
- Docker Compose

## Como rodar

### Com Docker

```bash
docker compose up -d --build
```

A aplicação sobe em `http://localhost:3005`.

### Local

Requer `yt-dlp` e `ffmpeg` instalados no sistema.

```bash
npm install
npm start
```

Por padrão roda na porta `3000`. Copie `.env.example` para `.env` para ajustar.

## Estrutura

```
src/
  server.js        entrada da aplicação
  config.js        configuração via env
  validators.js    validação de URL e nomes de arquivo
  ytdlp.js         integração com yt-dlp/ffmpeg
  routes/
    info.js        metadata do vídeo
    download.js    stream do MP3
    health.js      healthcheck
public/
  index.html
  styles.css
  js/
    app.js         orquestração da UI
    api.js         chamadas à API
    format.js      helpers de formatação
```

## Endpoints

- `GET /` — frontend
- `POST /api/info` — metadata (title, thumb, duration)
- `GET /api/download?url=...&quality=192` — stream MP3
- `GET /api/health` — healthcheck

## Configuração

Variáveis de ambiente (ver `.env.example`):

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `PORT` | `3000` | Porta do servidor |
| `RATE_LIMIT_MAX` | `40` | Requisições por IP a cada 15 min |
| `TRUST_PROXY` | `1` | Confiar no proxy reverso (`false` desativa) |

## Manutenção

O YouTube muda a API com frequência. Se parar de funcionar, rebuilde para pegar o yt-dlp mais recente:

```bash
docker compose build --no-cache
docker compose up -d
```

## Aviso legal

Use apenas para conteúdo que você tem o direito de baixar.
