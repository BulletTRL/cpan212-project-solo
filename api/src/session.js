import MongoStore from 'connect-mongo';
import session from 'express-session';
import { requireEnv } from './utils/require-env.js';

const secret = requireEnv(
  'SESSION_SECRET',
  'Add a long random value to .env, for example the output of: node -e "console.log(crypto.randomBytes(32).toString(\'base64\'))"',
);
const mongoUrl = requireEnv('MONGODB_URI', 'Copy .env.example to .env and put your connection string in it.');

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export const SESSION_COOKIE_NAME = 'plateplan.sid';

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
};

export const sessionStore = MongoStore.create({ mongoUrl, collectionName: 'sessions' });

export const sessionMiddleware = session({
  name: SESSION_COOKIE_NAME,
  secret,
  resave: false,
  saveUninitialized: false,
  store: sessionStore,
  cookie: { ...sessionCookieOptions, maxAge: SEVEN_DAYS_MS },
});
