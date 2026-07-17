const path = require('path');
const express = require('express');
const rateLimit = require('express-rate-limit');

const { PORT, TRUST_PROXY, RATE_LIMIT } = require('./config');
const infoRoute = require('./routes/info');
const downloadRoute = require('./routes/download');
const healthRoute = require('./routes/health');

const app = express();

app.set('trust proxy', TRUST_PROXY);
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

const apiLimiter = rateLimit({
  windowMs: RATE_LIMIT.windowMs,
  max: RATE_LIMIT.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Muitas requisições. Tenta de novo em alguns minutos.' }
});
app.use('/api/', apiLimiter);

app.use('/api', infoRoute);
app.use('/api', downloadRoute);
app.use('/api', healthRoute);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`ytmp3 rodando na porta ${PORT}`);
});
