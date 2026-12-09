import { User } from '../models/User.js';
import { HttpError } from '../utils/http-error.js';

export async function requireAuth(req, res, next) {
  const { userId } = req.session;
  if (!userId) {
    throw new HttpError(401, 'Log in to do this');
  }

  const user = await User.findById(userId);
  if (!user) {
    throw new HttpError(401, 'Log in to do this');
  }

  req.user = user;
  next();
}

export function assertOwner(doc, user, message) {
  if (!doc.owner.equals(user._id)) {
    throw new HttpError(403, message);
  }
}
