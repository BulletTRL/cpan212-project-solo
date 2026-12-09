import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';

const BCRYPT_COST = 12;

const HASH_FOR_UNKNOWN_EMAILS = bcrypt.hashSync('no account has this password', BCRYPT_COST);

export function passwordProblem(password) {
  if (typeof password !== 'string' || password.length < 8) {
    return 'Password must be 8 to 72 characters';
  }
  if (bcrypt.truncates(password)) {
    return 'Password must be 8 to 72 characters (accented letters and emoji count as more than one)';
  }
  return null;
}

export function hashPassword(password) {
  return bcrypt.hash(password, BCRYPT_COST);
}

export async function findUserByCredentials(email, password) {
  if (typeof email !== 'string' || typeof password !== 'string') {
    return null;
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  const matches = await bcrypt.compare(password, user?.passwordHash ?? HASH_FOR_UNKNOWN_EMAILS);
  return user && matches ? user : null;
}
