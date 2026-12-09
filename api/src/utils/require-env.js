export function requireEnv(name, hint = 'Copy .env.example to .env and fill it in.') {
  const value = process.env[name];
  if (!value) {
    console.error(`${name} is not set. ${hint}`);
    process.exit(1);
  }
  return value;
}
