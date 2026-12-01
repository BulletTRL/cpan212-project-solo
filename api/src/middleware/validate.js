import { HttpError } from '../utils/http-error.js';

export function validate(validator, { partial = false } = {}) {
  return (req, res, next) => {
    const { value, errors } = validator(req.body, { partial });
    if (Object.keys(errors).length > 0) {
      throw new HttpError(400, 'Validation failed', errors);
    }
    req.body = value;
    next();
  };
}
