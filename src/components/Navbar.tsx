'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { setLang, useLang } from './useLang';

const links = [
  { pt: 'Sobre', en: 'About', href: '#sobre' },
  { pt: 'Habilidades', en: 'Skills', href: '#habilidades' },
  { pt: 'Projetos', en: 'Projects', href: '#projetos' },
  { pt: 'Contato', en: 'Contact', href: '#contato' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, t } = useLang();

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  }, [lang]);

  return (
    <header className="fixed inset-x-0 top-6 z-20 mx-auto w-[95%] max-w-7xl">
      <title>{t('Portfólio - Fabio Echenique', 'Portfolio - Fabio Echenique')}</title>
      <div className="glass flex items-center justify-between gap-5 rounded-full bg-[#181420]/85! p-2 pl-6.5 max-[379px]:gap-2 max-[379px]:pl-4">
        <a href="#inicio" className="py-2 font-display text-[21px] font-black tracking-[-0.04em]">
          Fabio<span className="text-accent">.</span>
        </a>
        <nav aria-label={t('Principal', 'Main')} className="hidden gap-8 text-base md:flex">
          {links.map(({ href, ...label }) => (
            <a key={href} href={href} className="py-2.5 text-[#a9a5b3] hover:text-white">
              {label[lang]}
            </a>
          ))}
        </nav>
        <div className="flex gap-1.5">
          <button
            type="button"
            lang={lang === 'en' ? 'pt-BR' : 'en'}
            aria-label={t('EN: view site in English', 'PT: ver o site em português')}
            title={t('View site in English', 'Ver o site em português')}
            onClick={() => setLang(lang === 'en' ? 'pt' : 'en')}
            className="grid size-11.5 cursor-pointer place-items-center rounded-full bg-white/10 text-base font-semibold hover:bg-white/20"
          >
            {t('EN', 'PT')}
          </button>
          <a href="mailto:echewfa@gmail.com" className="pill min-h-11.5 bg-accent px-5.5 text-paper max-[379px]:px-3 hover:bg-soft">
            {t('Contratar', 'Hire me')}
          </a>
          <button
            type="button"
            aria-label={open ? t('Fechar menu', 'Close menu') : t('Abrir menu', 'Open menu')}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="grid size-11.5 place-items-center rounded-full bg-white/10 md:hidden"
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu" className="glass mt-2 flex flex-col rounded-[28px] bg-[#1b1624]! px-6.5 py-3 md:hidden">
          {links.map(({ href, ...label }) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3">
              {label[lang]}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
