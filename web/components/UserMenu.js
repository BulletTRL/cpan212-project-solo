'use client';

import Link from 'next/link';
import { useAuth } from './AuthProvider';

export default function UserMenu() {
  const { user } = useAuth();

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.assign('/plans');
  }

  if (user === undefined) {
    return <div className="user-menu" />;
  }

  if (user === null) {
    return (
      <div className="user-menu">
        <Link href="/login">Log in</Link>
        <Link href="/register">Register</Link>
      </div>
    );
  }

  return (
    <div className="user-menu">
      <span>Signed in as {user.name}</span>
      <button type="button" className="logout" onClick={handleLogout}>
        Log out
      </button>
    </div>
  );
}
