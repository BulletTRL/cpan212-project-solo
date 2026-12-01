'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RemoveItemButton({ itemId }) {
  const router = useRouter();
  const [removing, setRemoving] = useState(false);

  async function handleRemove() {
    setRemoving(true);
    try {
      const res = await fetch(`/api/meal-items/${itemId}`, { method: 'DELETE' });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setRemoving(false);
    }
  }

  return (
    <button type="button" className="link-button" onClick={handleRemove} disabled={removing}>
      {removing ? 'Removing...' : 'Remove'}
    </button>
  );
}
