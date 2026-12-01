'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'plateplan:starred-plans';

const StarredPlansContext = createContext(null);

export function StarredPlansProvider({ children }) {
  const [starredIds, setStarredIds] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(stored)) {
        setStarredIds(stored);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  function toggleStar(planId) {
    const next = starredIds.includes(planId)
      ? starredIds.filter((id) => id !== planId)
      : [...starredIds, planId];
    setStarredIds(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  const value = {
    starredIds,
    isStarred: (planId) => starredIds.includes(planId),
    toggleStar,
  };

  return <StarredPlansContext value={value}>{children}</StarredPlansContext>;
}

export function useStarredPlans() {
  const context = useContext(StarredPlansContext);
  if (!context) {
    throw new Error('useStarredPlans must be used inside <StarredPlansProvider>');
  }
  return context;
}
