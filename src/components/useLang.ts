'use client';

import { useSyncExternalStore } from 'react';

export type Lang = 'pt' | 'en';

const listeners = new Set<() => void>();
let current: Lang | undefined;

function read(): Lang {
  if (!current) {
    // O navegador pode bloquear o localStorage; aí o site abre em português.
    try {
      current = localStorage.getItem('lang') === 'en' ? 'en' : 'pt';
    } catch {
      current = 'pt';
    }
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem('lang', lang);
  } catch {}
  listeners.forEach((listener) => listener());
}

/** Idioma atual e t('português', 'inglês'), que devolve o texto certo. */
export function useLang() {
  const lang = useSyncExternalStore<Lang>(subscribe, read, () => 'pt');
  return { lang, t: (pt: string, en: string) => (lang === 'en' ? en : pt) };
}
