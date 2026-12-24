'use client';

import { Database, Monitor, Server } from 'lucide-react';
import {
  SiNestjs, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma, SiReact, SiTailwindcss, SiTypescript,
} from 'react-icons/si';
import { SectionTitle } from './SectionTitle';
import { useLang } from './useLang';

const skills = [
  {
    area: 'Front-end',
    icon: Monitor,
    techs: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    area: 'Back-end',
    icon: Server,
    techs: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'NestJS', icon: SiNestjs },
    ],
  },
  {
    area: 'Bancos de dados',
    areaEn: 'Databases',
    icon: Database,
    techs: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'SQL Server', icon: Database },
      { name: 'Prisma', icon: SiPrisma },
    ],
  },
];

export function SkillsSection() {
  const { t } = useLang();

  return (
    <section id="habilidades" className="wrap scroll-mt-20 py-20">
      <SectionTitle label={t('Habilidades', 'Skills')}>{t('O que eu uso', 'What I use')}</SectionTitle>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {skills.map(({ area, areaEn = area, icon: Icon, techs }) => (
          <div key={area} data-reveal>
            <div data-tilt="20" className="glass h-full rounded-[2rem] p-8">
              <div className="grid size-16 place-items-center rounded-[20px] bg-accent/10">
                <Icon size={30} className="text-soft" aria-hidden />
              </div>
              <h3 className="mt-6 mb-4.5 font-display text-2xl font-bold">{t(area, areaEn)}</h3>
              <ul className="space-y-3.5">
                {techs.map(({ name, icon: TechIcon }) => (
                  <li key={name} className="flex items-center gap-3.5 text-[#dedbe5]">
                    <TechIcon size={20} className="text-soft" aria-hidden />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
