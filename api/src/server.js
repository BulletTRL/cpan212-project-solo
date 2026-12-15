import mongoose from 'mongoose';
import { app } from './app.js';
import { connectDb } from './db.js';
import { sessionStore } from './session.js';

const port = process.env.PORT ?? 4000;
const SHUTDOWN_TIMEOUT_MS = 25_000;

await connectDb();

const server = app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`PlatePlan API running at http://localhost:${port}`);
});

function shutDown(signal) {
  console.log(`${signal} received, closing the server`);

  setTimeout(() => {
    console.error('Open connections did not close in time, exiting anyway');
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS).unref();

  server.close(async (error) => {
    let exitCode = error ? 1 : 0;
    try {
      await Promise.all([mongoose.disconnect(), sessionStore.close()]);
      console.log('Server and database connections closed');
    } catch (closeError) {
      console.error('Could not close the database connections:', closeError);
      exitCode = 1;
    }
    process.exit(exitCode);
  });
}

process.once('SIGTERM', () => shutDown('SIGTERM'));
process.once('SIGINT', () => shutDown('SIGINT'));
