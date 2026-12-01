import mongoose from 'mongoose';
import { HttpError } from '../utils/http-error.js';
import { messagesByField } from '../utils/validation.js';

function describeError(err) {
  if (err.type === 'entity.parse.failed') {
    return { status: 400, message: 'Request body must be valid JSON' };
  }
  if (err instanceof mongoose.Error.ValidationError) {
    return { status: 400, message: 'Validation failed', details: messagesByField(err) };
  }
  if (err instanceof mongoose.Error.CastError) {
    return { status: 400, message: 'Validation failed', details: { [err.path]: err.message } };
  }

  const status = err.status ?? 500;
  if (err instanceof HttpError || status < 500) {
    return { status, message: err.message, details: err.details };
  }
  console.error(err);
  return { status, message: 'Internal server error' };
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const { status, message, details } = describeError(err);
  res.status(status).json({ error: { message, details } });
}
