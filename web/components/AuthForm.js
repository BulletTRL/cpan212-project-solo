'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AuthForm({ mode, next }) {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const isRegister = mode === 'register';

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSubmitting(true);
    setErrors({});
    setMessage('');

    try {
      const res = await fetch(isRegister ? '/api/auth/register' : '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          isRegister
            ? { name: form.get('name'), email: form.get('email'), password: form.get('password') }
            : { email: form.get('email'), password: form.get('password') },
        ),
      });
      const body = await res.json();

      if (!res.ok) {
        setErrors(body.error?.details ?? {});
        setMessage(body.error?.message ?? `The API answered ${res.status}`);
        return;
      }
      window.location.assign(next);
    } catch {
      setMessage('Could not reach the PlatePlan API. Check that it is running.');
    } finally {
      setSubmitting(false);
    }
  }

  const otherPage = isRegister ? '/login' : '/register';
  const nextQuery = next === '/plans' ? '' : `?next=${encodeURIComponent(next)}`;

  return (
    <>
      {message && (
        <div className="summary" role="alert">
          <p>{message}</p>
        </div>
      )}

      <form className="form card" onSubmit={handleSubmit} noValidate>
        {isRegister && (
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" autoComplete="name" maxLength={100} />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>
        )}

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="password">
            Password {isRegister && <span className="muted">(8 to 72 characters)</span>}
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        <button type="submit" className="button" disabled={submitting}>
          {submitting ? 'Please wait...' : isRegister ? 'Create account' : 'Log in'}
        </button>
      </form>

      <p>
        {isRegister ? 'Already have an account? ' : 'New here? '}
        <Link href={`${otherPage}${nextQuery}`}>{isRegister ? 'Log in' : 'Create an account'}</Link>
      </p>
    </>
  );
}
