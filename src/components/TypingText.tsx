'use client';

import { useEffect, useState } from 'react';
import { useLang } from './useLang';

const phrasesByLang = {
  pt: [
    'Desenvolvedor full stack',
    'TypeScript, React e Next.js',
    'Node.js e NestJS',
    'Da interface ao banco de dados',
  ],
  en: [
    'Full stack developer',
    'TypeScript, React and Next.js',
    'Node.js and NestJS',
    'From interface to database',
  ],
};

/** Use com key={lang}: trocar de idioma recomeça a digitação. */
export function TypingText() {
  const { lang, t } = useLang();
  const phrases = phrasesByLang[lang];
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let phrase = 0;
    let length = phrases[0].length;
    let erasing = true;
    let timer = setTimeout(step, 2000);

    function step() {
      length += erasing ? -1 : 1;
      setText(phrases[phrase].slice(0, length));
      let delay = erasing ? 40 : 80;
      if (erasing && length === 0) {
        erasing = false;
        phrase = (phrase + 1) % phrases.length;
      } else if (!erasing && length === phrases[phrase].length) {
        erasing = true;
        delay = 2000;
      }
      timer = setTimeout(step, delay);
    }

    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <>
      <span className="sr-only">
        {t(
          'Desenvolvedor full stack: TypeScript, React, Next.js e Node.js',
          'Full stack developer: TypeScript, React, Next.js and Node.js',
        )}
      </span>
      <span aria-hidden="true">
        {text}
        <span className="ml-1.5 inline-block h-[1em] w-[3px] animate-blink bg-accent align-[-0.12em]" />
      </span>
    </>
  );
}
