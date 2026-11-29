import { useCallback, useEffect, useState } from 'react';

export type UniverseChoice = 'hero' | 'cartoons';

const STORAGE_KEY = 'ak_portfolio_universe';

export function useUniversePreference() {
  const [lastChoice, setLastChoice] = useState<UniverseChoice | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'hero' || saved === 'cartoons') {
        setLastChoice(saved);
      }
    } catch {
      // Ignore storage restrictions (private browsing / sandboxed iframes)
    }
  }, []);

  const saveChoice = useCallback((choice: UniverseChoice) => {
    setLastChoice(choice);
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  return { lastChoice, saveChoice };
}
