"use client";

import Image, { type StaticImageData } from "next/image";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Effects } from "@/components/Effects";
import { Navbar } from "@/components/Navbar";
import { Orb } from "@/components/Orb";
import { SectionTitle } from "@/components/SectionTitle";
import { SkillsSection } from "@/components/SkillsSection";
import { TypingText } from "@/components/TypingText";
import { useLang } from "@/components/useLang";
import apae from "@/assets/apae.webp";
import dualsense from "@/assets/dualsense.webp";
import npc from "@/assets/npc.webp";
import radar from "@/assets/radar.webp";
import tarefas from "@/assets/tarefas.webp";

type Text = { pt: string; en: string };

type Project = {
  title: string;
  description: Text;
  techs: string;
  badge: Text;
  image: StaticImageData;
  alt: Text;
  wide?: boolean;
  full?: boolean;
  contain?: boolean;
  code?: string;
  live?: string;
};

const projects: Project[] = [
  {
    title: "Radar de Recompra",
    description: {
      pt: "Mostra ao vendedor para quais clientes ligar, prevendo a próxima compra pelo histórico de pedidos. Também indica quem visitar no caminho até um cliente.",
      en: "Shows salespeople which customers to call by predicting each one's next purchase from their order history. It also suggests who to visit on the way to a customer.",
    },
    techs: "Next.js, TypeScript, Prisma, SQLite",
    badge: {
      pt: "Demonstração com dados fictícios",
      en: "Demo with fictional data",
    },
    image: radar,
    alt: {
      pt: "Lista do Radar de Recompra, com clientes separados em atrasados, hoje, próximos 3 dias e parados",
      en: "Radar de Recompra list, with customers grouped as overdue, today, next 3 days and inactive",
    },
    full: true,
    live: "https://radar-recompra-mu.vercel.app/?de=portfolio",
  },
  {
    title: "APAE de Cerquilho",
    description: {
      pt: "Plataforma para a APAE captar e gerenciar doadores mensais. O morador escolhe o valor e segue para o WhatsApp; a secretaria acompanha tudo em um painel próprio.",
      en: "A platform for APAE, a Brazilian disability support charity, to find and manage monthly donors. Residents choose an amount and continue on WhatsApp; the office tracks everything in its own dashboard.",
    },
    techs: "Next.js, TypeScript, PostgreSQL",
    badge: {
      pt: "Doações mensais para a APAE",
      en: "Monthly donations for APAE",
    },
    image: apae,
    alt: {
      pt: "Página inicial do Sócio Contribuinte da APAE de Cerquilho",
      en: "Home page of the APAE de Cerquilho monthly donor site",
    },
    wide: true,
    code: "https://github.com/fabinhose12/socio-apae-cerquilho",
    live: "https://socio-apae-cerquilho.vercel.app",
  },
  {
    title: "NPC Consultoria",
    description: {
      pt: "Site para uma consultoria de treino e alimentação, com antes e depois, cardápios e contato pelo WhatsApp.",
      en: "A website for a training and nutrition coaching business, with before and after photos, meal plans and contact through WhatsApp.",
    },
    techs: "Next.js, React, Tailwind",
    badge: {
      pt: "Em progresso",
      en: "In progress",
    },
    image: npc,
    alt: {
      pt: "Seção de exemplos de cardápios do site da NPC Consultoria",
      en: "Sample meal plans section of the NPC Consultoria website",
    },
  },
  {
    title: "DualSenseReader",
    description: {
      pt: "Lê os comandos de um controle de PS5 e mostra cada botão, gatilho, analógico e toque no touchpad direto no navegador.",
      en: "Reads the inputs of a PS5 controller and shows every button, trigger, stick and touchpad touch right in the browser.",
    },
    techs: "WebSockets",
    badge: {
      pt: "Resposta em tempo real",
      en: "Real-time response",
    },
    image: dualsense,
    alt: {
      pt: "Controle DualSense desenhado na tela, com botões, gatilho e touchpad acesos ao toque",
      en: "DualSense controller drawn on screen, with buttons, trigger and touchpad lighting up when touched",
    },
    contain: true,
    code: "https://github.com/fabinhose12/dualsense-reader",
  },
  {
    title: "Task Management System",
    description: {
      pt: "Sistema de gestão de tarefas com autenticação JWT, validação de dados e documentação Swagger.",
      en: "A task management system with JWT authentication, data validation and Swagger documentation.",
    },
    techs: "NestJS, Next.js, Prisma",
    badge: {
      pt: "Cada conta protegida por login",
      en: "Every account protected by login",
    },
    image: tarefas,
    alt: {
      pt: "Lista de tarefas com autor e responsável de cada uma",
      en: "Task list showing the author and assignee of each task",
    },
    wide: true,
    code: "https://github.com/fabinhose12/ToDo",
  },
];

function ProjectCard({ title, description, techs, badge, image, alt, wide, full, contain, code, live }: Project) {
  const { lang, t } = useLang();

  return (
    <article data-reveal className={full ? "md:col-span-2 lg:col-span-3" : wide ? "md:col-span-2" : undefined}>
      <div
        data-tilt={wide || full ? 8 : 20}
        className="glass flex h-full flex-col overflow-hidden rounded-[2rem]"
      >
        <div className="relative h-[clamp(210px,31vw,400px)] bg-[#0b0f1c]">
          <Image
            src={image}
            alt={alt[lang]}
            fill
            quality={90}
            sizes={
              full
                ? "(min-width: 1280px) 1240px, 92vw"
                : wide
                ? "(min-width: 1280px) 820px, (min-width: 1024px) 64vw, 92vw"
                : "(min-width: 768px) 640px, 92vw"
            }
            className={contain ? "object-contain" : "object-cover object-left-top"}
          />
          <span className="absolute right-4 bottom-4 rounded-full border border-accent/40 bg-paper/90 px-4 py-1 text-[15px]">
            {techs}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <h3 className="mb-2.5 font-display text-2xl leading-tight font-bold tracking-[-0.02em]">
            {title}
          </h3>
          <p className="mb-4.5 max-w-[62ch] text-muted">{description[lang]}</p>
          <div className="mt-auto flex flex-wrap items-center gap-x-5.5 gap-y-1">
            <span className="rounded-full bg-accent/16 px-4 py-1 text-[15px] font-semibold text-soft">
              {badge[lang]}
            </span>
            {live && (
              <a className="text-link" href={live} target="_blank" rel="noopener noreferrer" aria-label={`${t("Abrir projeto", "Open project")}: ${title}`}>
                {t("Abrir projeto", "Open project")}
              </a>
            )}
            {code && (
              <a className="text-link" href={code} target="_blank" rel="noopener noreferrer" aria-label={`${t("Ver código", "View code")}: ${title}`}>
                {t("Ver código", "View code")}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const { lang, t } = useLang();

  return (
    <div className="relative overflow-hidden">
      <Orb depth={0.1} className="top-30 -left-35 size-105 opacity-35 blur-3xl" />
      <Orb depth={0.4} className="top-48 right-[calc(50%-min(50vw+70px,500px))] size-30 opacity-75 blur-[6px]" />
      <Orb depth={0.3} className="top-150 left-[calc(50%-min(50vw+24px,470px))] size-14.5 opacity-70 blur-[3px]" />
      <Orb depth={0.2} className="top-260 -right-55 size-115 opacity-25 blur-3xl" />
      <Orb depth={0.15} className="top-575 -left-50 size-95 opacity-25 blur-3xl" />

      <Navbar />

      <main>
        <section
          id="inicio"
          className="wrap flex min-h-[clamp(640px,100svh,860px)] flex-col items-center justify-center pt-36 pb-20 text-center"
        >
          <p className="glass mb-7.5 inline-flex animate-enter items-center gap-3 rounded-full px-5 py-2 text-base">
            <span aria-hidden="true" className="size-2.5 animate-halo rounded-full bg-green-400" />
            {t("Pronto para novos desafios", "Ready for new challenges")}
          </p>
          <h1 className="animate-enter font-display text-[clamp(2.75rem,12.2vw,10.5rem)] leading-[0.9] font-black tracking-[-0.055em] uppercase [animation-delay:0.12s]">
            <span className="block">Fabio</span>{" "}
            <span className="block bg-linear-to-r from-soft to-accent bg-clip-text px-[0.06em] pb-[0.04em] text-transparent">
              Echenique
            </span>
          </h1>
          <p className="mt-8 min-h-[1.4em] animate-enter text-[clamp(1.25rem,2.3vw,1.8rem)] leading-[1.4] font-medium [animation-delay:0.24s]">
            <TypingText key={lang} />
          </p>
          <div className="mt-10 flex animate-enter flex-wrap justify-center gap-3.5 [animation-delay:0.36s]">
            <a className="pill bg-white text-paper hover:bg-soft" href="#projetos">{t("Ver projetos", "See projects")}</a>
            <a className="pill glass hover:bg-white/10" href="#contato">{t("Entrar em contato", "Get in touch")}</a>
          </div>
        </section>

        <AboutSection />
        <SkillsSection />

        <section id="projetos" className="wrap scroll-mt-20 py-20">
          <SectionTitle label={t("Projetos", "Projects")}>{t("Projetos em destaque", "Featured projects")}</SectionTitle>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </section>

        <ContactSection />
      </main>
      <Effects />
    </div>
  );
}
