'use client';

import { useAuth } from './AuthProvider';

export default function OwnerOnly({ ownerId, children, fallback = null }) {
  const { user } = useAuth();

  if (user === undefined) {
    return null;
  }
  if (!user || user.id !== ownerId) {
    return fallback;
  }
  return children;
}
