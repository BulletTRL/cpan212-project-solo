import { app } from './app.js';
import { connectDb } from './db.js';

const port = process.env.PORT ?? 4000;

await connectDb();

app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`PlatePlan API running at http://localhost:${port}`);
});
