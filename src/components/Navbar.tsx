'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-6 z-20 mx-auto w-[95%] max-w-7xl">
      <div className="glass flex items-center justify-between gap-5 rounded-full bg-[#181420]/85! p-2 pl-6.5">
        <a href="#inicio" className="py-2 font-display text-[21px] font-black tracking-[-0.04em]">
          Fabio<span className="text-accent">.</span>
        </a>
        <nav aria-label="Principal" className="hidden gap-8 text-base md:flex">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="py-2.5 text-[#a9a5b3] hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex gap-1.5">
          <a href="mailto:echewfa@gmail.com" className="pill min-h-11.5 bg-accent px-5.5 text-paper hover:bg-soft">
            Contratar
          </a>
          <button
            type="button"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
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
          {links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
