import mongoose from 'mongoose';
import { HttpError } from './http-error.js';

export async function findByIdOr404(Model, id, message) {
  const doc = mongoose.isValidObjectId(id) ? await Model.findById(id) : null;
  if (!doc) {
    throw new HttpError(404, message);
  }
  return doc;
}
