'use client';

import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { Orb } from './Orb';
import { useLang } from './useLang';

const email = 'echewfa@gmail.com';

const socials = [
  { label: 'GitHub', href: 'https://github.com/fabinhose12', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fabioechenique/', icon: FaLinkedin },
];

export function ContactSection() {
  const { t } = useLang();

  return (
    <section id="contato" className="wrap scroll-mt-16 pt-20 pb-28">
      <Orb depth={0.05} className="-bottom-15 -left-15 size-105 opacity-25 blur-3xl" />
      <Orb depth={0.05} className="top-5 -right-15 size-105 opacity-25 blur-3xl" />
      <div data-reveal className="glass relative rounded-[2rem] px-6 py-10 text-center md:p-16">
        <h2 className="heading">{t('Vamos conversar?', 'Shall we talk?')}</h2>
        <p className="mx-auto mt-5 mb-9 max-w-[46ch] text-lg text-[#cfcbd8]">
          {t(
            'Estou aberto a oportunidades, colaborações ou um bom papo sobre tecnologia.',
            'I\'m open to opportunities, collaborations or a good chat about technology.',
          )}
        </p>
        <a
          href={`mailto:${email}`}
          className="pill min-h-18 bg-accent px-6 text-[clamp(1.0625rem,2vw,1.375rem)] text-paper transition-transform hover:scale-105 md:px-11"
        >
          <Mail size={26} aria-hidden />
          {email}
        </a>
        <div className="mt-13 flex justify-center gap-11 border-t border-white/5 pt-7">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-1.5 text-base text-[#dedbe5] hover:text-white"
            >
              <Icon size={26} className="text-soft" aria-hidden />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
