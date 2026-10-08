import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const KEY = 'diary-theme';

const current = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

// index.html sets the starting theme before paint; this keeps it in sync
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // private mode or blocked storage: the choice just won't persist
    }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  return { theme, toggle };
}
