'use client';

import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-carbon hover:text-shell"
      aria-label="Alternar tema"
      title="Alternar tema"
    >
      {/* O CSS escolhe o ícone, então servidor e navegador geram o mesmo HTML. */}
      <Sun className="hidden size-5 dark:block" />
      <Moon className="size-5 dark:hidden" />
    </button>
  );
}
