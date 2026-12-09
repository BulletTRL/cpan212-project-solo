'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeletePlanButton({ planId }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState('');

  async function handleDelete() {
    if (!window.confirm('Delete this meal plan and all its foods?')) {
      return;
    }
    setDeleting(true);
    setMessage('');
    try {
      const res = await fetch(`/api/plans/${planId}`, { method: 'DELETE' });
      if (!res.ok) {
        const body = await res.json();
        setMessage(body.error?.message ?? `The API answered ${res.status}`);
        return;
      }
      router.push('/plans');
      router.refresh();
    } catch {
      setMessage('Could not reach the API.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <button type="button" className="button danger" onClick={handleDelete} disabled={deleting}>
        {deleting ? 'Deleting...' : 'Delete plan'}
      </button>
      {message && <p role="alert">{message}</p>}
    </>
  );
}
