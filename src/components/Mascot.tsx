'use client';

import { useLang } from './useLang';

/** Versão anime do Fabio; o balão aparece ao passar o mouse, tocar ou focar. */
export function Mascot({ className }: { className?: string }) {
  const { t } = useLang();

  return (
    <button type="button" aria-label={t('Mascote do Fabio dizendo: Bora codar?', 'Fabio\'s mascot saying: Let\'s code?')} className={`group cursor-pointer ${className}`}>
      <span className="absolute bottom-full left-1/2 rounded-[20px_20px_20px_4px] bg-white px-4 py-2 text-base font-semibold whitespace-nowrap text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">
        {t('Bora codar?', 'Let\'s code?')}
      </span>
      <svg viewBox="0 0 320 350" aria-hidden="true" className="block w-full animate-float overflow-visible">
        <path d="M66 330c-8-58 26-98 94-98s102 40 94 98c-1 9-7 14-16 14H82c-9 0-15-5-16-14z" fill="#c8793a" />
        <path d="M66 330c-8-58 26-98 94-98-52 14-70 52-66 112H82c-9 0-15-5-16-14z" fill="#a95f2a" />
        <path d="M136 226h48v14c0 11-10 19-24 19s-24-8-24-19z" fill="#dc9a74" />
        <ellipse cx="52" cy="146" rx="17" ry="21" fill="#efb48f" />
        <ellipse cx="268" cy="146" rx="17" ry="21" fill="#efb48f" />
        <path d="M46 140c6-3 11 3 9 13M274 140c-6-3-11 3-9 13" fill="none" stroke="#c98560" strokeWidth="3" strokeLinecap="round" />
        <path d="M54 122c0-66 44-98 106-98s106 32 106 98c0 74-44 116-106 116S54 196 54 122z" fill="#f8c9a6" />
        <path d="M45 138C32 62 76 8 150 8c14-9 32-9 42-1 60 4 96 60 82 131-5-2-9-10-10-20-3-18-10-30-20-39 1 12-2 20-8 27-8-22-22-34-40-40 3 12 1 20-5 27-14-17-32-24-54-24 7 6 9 13 7 21-24-4-46 4-62 22-14 12-20 28-37 26z" fill="#3a2320" />
        <path d="M92 48c18-18 42-25 66-22M188 30c20 5 36 17 46 34" fill="none" stroke="#6b4438" strokeWidth="7" strokeLinecap="round" />
        <path d="M88 116c10-8 24-9 35-3M197 113c11-6 25-5 35 3" fill="none" stroke="#3a2320" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="107" cy="152" rx="17" ry="22" fill="#2c1a20" />
        <ellipse cx="213" cy="152" rx="17" ry="22" fill="#2c1a20" />
        <ellipse cx="107" cy="161" rx="11" ry="10" fill="#8a4fd0" />
        <ellipse cx="213" cy="161" rx="11" ry="10" fill="#8a4fd0" />
        <circle cx="101" cy="143" r="7" fill="#fff" />
        <circle cx="207" cy="143" r="7" fill="#fff" />
        <circle cx="113" cy="164" r="3.500" fill="#fff" />
        <circle cx="219" cy="164" r="3.500" fill="#fff" />
        <ellipse cx="80" cy="186" rx="15" ry="8" fill="#f0957f" opacity="0.6" />
        <ellipse cx="240" cy="186" rx="15" ry="8" fill="#f0957f" opacity="0.6" />
        <path d="M155 172q5 4 10 0" fill="none" stroke="#c98560" strokeWidth="3" strokeLinecap="round" />
        <path d="M136 198h48c-1 17-10 26-24 26s-23-9-24-26z" fill="#7a2430" />
        <path d="M139 198h42l-2 8h-38z" fill="#fff" />
        <path d="M160 186c-9-6-24-4-34 9 12 5 25 5 34-1 9 6 22 6 34 1-10-13-25-15-34-9z" fill="#3a2320" />
        <path d="M98 268h124c6 0 10 4 10 10v58H88v-58c0-6 4-10 10-10z" fill="#2b2452" />
        <path d="M98 268h124c6 0 10 4 10 10v3H88v-3c0-6 4-10 10-10z" fill="#4a3f86" />
        <path d="m148 294-12 11 12 11M172 294l12 11-12 11" fill="none" stroke="#D8B4FE" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="72" y="334" width="176" height="12" rx="6" fill="#6558ad" />
        <ellipse cx="86" cy="314" rx="17" ry="15" fill="#f8c9a6" />
        <ellipse cx="234" cy="314" rx="17" ry="15" fill="#f8c9a6" />
      </svg>
    </button>
  );
}
