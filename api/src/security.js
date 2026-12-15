import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { HttpError } from './utils/http-error.js';

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export const helmetMiddleware = helmet();

export const apiLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res, next, options) =>
    next(new HttpError(options.statusCode, 'Too many requests. Try again in a few minutes.')),
});

function readTrustProxy() {
  const value = process.env.TRUST_PROXY;
  if (!value) {
    return null;
  }
  if (!/^\d+$/.test(value)) {
    console.error('TRUST_PROXY must be a whole number (the number of proxies in front of the app), for example 1.');
    process.exit(1);
  }
  return Number(value);
}

export const trustProxyHops = readTrustProxy();

export const authLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res, next, options) =>
    next(new HttpError(options.statusCode, 'Too many login or register attempts. Try again in 15 minutes.')),
});
