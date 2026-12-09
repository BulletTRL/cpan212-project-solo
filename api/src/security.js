import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { HttpError } from './utils/http-error.js';

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export const helmetMiddleware = helmet();

export const authLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res, next, options) =>
    next(new HttpError(options.statusCode, 'Too many login or register attempts. Try again in 15 minutes.')),
});
