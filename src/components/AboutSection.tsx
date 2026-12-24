import Image from 'next/image';
import { Code, GraduationCap } from 'lucide-react';
import fabio from '@/assets/fabio.webp';
import { Mascot } from './Mascot';
import { SectionTitle } from './SectionTitle';

const facts = [
  { icon: Code, title: 'Full stack', text: 'Da interface ao banco de dados.' },
  { icon: GraduationCap, title: 'Anhanguera', text: 'Cursando o 7º semestre.' },
];

export function AboutSection() {
  return (
    <section id="sobre" className="wrap scroll-mt-20 py-20">
      <div className="grid items-center gap-x-18 gap-y-20 md:grid-cols-[1fr_1.15fr]">
        <div data-reveal className="relative mx-auto w-full max-w-130">
          <div className="glass aspect-square overflow-hidden rounded-[3rem] p-3">
            <Image
              src={fabio}
              alt="Foto de Fabio Echenique"
              quality={90}
              sizes="(min-width: 1280px) 500px, (min-width: 768px) 42vw, 92vw"
              className="size-full rounded-[2.35rem] object-cover object-top"
            />
          </div>
          <Mascot className="absolute -bottom-9 -left-2 w-[36%] sm:-left-6" />
          <p className="absolute -right-1 -bottom-6 rounded-[22px] border border-accent/45 bg-[#241a38] px-5.5 py-3.5 text-base leading-snug sm:-right-2.5">
            <span className="block font-display text-3xl font-black text-soft">7º</span>
            semestre
          </p>
        </div>
        <div data-reveal>
          <SectionTitle label="Sobre mim">Código legível, do início ao fim</SectionTitle>
          <p className="mt-6 mb-8 text-lg text-muted">
            Estudo Engenharia de Software e Sistemas de Informação na Anhanguera.
            Meu foco é tipagem estática com TypeScript, APIs REST bem organizadas
            e modelagem de dados eficiente.
          </p>
          <div className="grid gap-4.5 sm:grid-cols-2">
            {facts.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <div data-tilt="20" className="glass h-full rounded-[26px] p-6">
                  <Icon size={28} className="text-soft" aria-hidden />
                  <h3 className="mt-3 mb-1 font-display text-xl font-bold">{title}</h3>
                  <p className="text-base text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
