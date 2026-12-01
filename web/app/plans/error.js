'use client';

import { useEffect } from 'react';

export default function PlansError({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="card" role="alert">
      <h1>Something went wrong</h1>
      <p>The meal plans couldn&apos;t be loaded. Check that the API is running, then try again.</p>
      <button type="button" className="button" onClick={() => retry()}>
        Try again
      </button>
    </section>
  );
}
