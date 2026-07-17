const PORT = Number(process.env.PORT) || 3000;

const TRUST_PROXY = process.env.TRUST_PROXY === 'false' ? false : 1;

const RATE_LIMIT = {
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.RATE_LIMIT_MAX) || 40
};

const ALLOWED_QUALITIES = ['128', '192', '256', '320'];
const DEFAULT_QUALITY = '192';

module.exports = {
  PORT,
  TRUST_PROXY,
  RATE_LIMIT,
  ALLOWED_QUALITIES,
  DEFAULT_QUALITY
};
