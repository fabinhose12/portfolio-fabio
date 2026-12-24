import Image, { type StaticImageData } from "next/image";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import apae from "@/assets/apae.webp";
import dualsense from "@/assets/dualsense.webp";
import fabio from "@/assets/fabio.webp";
import npc from "@/assets/npc.webp";
import tarefas from "@/assets/tarefas.webp";

type Project = {
  title: string;
  description: string;
  techs: string;
  code?: string;
  live?: string;
  status?: string;
};

const featured: Project = {
  title: "Sócio Contribuinte, APAE de Cerquilho",
  description:
    "Plataforma para a APAE captar e gerenciar doadores mensais. O morador escolhe o valor e segue para o WhatsApp da instituição; a secretaria acompanha tudo em um painel próprio.",
  techs: "Next.js, TypeScript, PostgreSQL, Prisma",
  code: "https://github.com/fabinhose12/socio-apae-cerquilho",
  live: "https://socio-apae-cerquilho.vercel.app",
};

const projects: (Project & { image: StaticImageData; alt: string })[] = [
  {
    title: "NPC Consultoria",
    status: "Em progresso",
    description:
      "Site para uma consultoria de treino e alimentação, com comparador de antes e depois, exemplos de cardápios e contato direto pelo WhatsApp.",
    techs: "Next.js, React, TypeScript, Tailwind CSS",
    image: npc,
    alt: "Seção de exemplos de cardápios do site da NPC Consultoria",
  },
  {
    title: "DualSenseReader",
    description:
      "Lê os comandos de um controle de PS5 em tempo real e mostra cada botão, gatilho e analógico no navegador.",
    techs: "C#, .NET, WebSockets, HidSharp",
    code: "https://github.com/fabinhose12/dualsense-reader",
    image: dualsense,
    alt: "Tela do leitor do controle DualSense",
  },
  {
    title: "Task Management System",
    description:
      "Sistema de gestão de tarefas com autenticação JWT, validação de dados e documentação Swagger.",
    techs: "NestJS, Next.js, TypeScript, Prisma",
    code: "https://github.com/fabinhose12/ToDo",
    live: "https://to-do-two-peach.vercel.app",
    image: tarefas,
    alt: "Lista de tarefas com autor e responsável de cada uma",
  },
];

function ProjectDetails({ title, description, techs, code, live }: Project) {
  const link =
    "py-2.5 text-accent underline underline-offset-4 hover:decoration-2";
  return (
    <>
      <p className="max-w-[58ch] text-muted">{description}</p>
      <p className="mt-3 mb-2 text-[15px] text-muted">{techs}</p>
      <div className="flex flex-wrap gap-x-6 font-medium">
        {live && (
          <a className={link} href={live} target="_blank" rel="noopener noreferrer" aria-label={`Abrir projeto: ${title}`}>
            Abrir projeto
          </a>
        )}
        {code && (
          <a className={link} href={code} target="_blank" rel="noopener noreferrer" aria-label={`Ver código: ${title}`}>
            Ver código
          </a>
        )}
      </div>
    </>
  );
}

export default function Home() {
  return (
    <>
      <header className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5">
        <span className="font-semibold">Fabio Echenique</span>
        <nav aria-label="Principal" className="flex items-center gap-6 text-base">
          <a className="py-2.5 hover:underline" href="#projetos">Projetos</a>
          <a className="py-2.5 hover:underline" href="#sobre">Sobre</a>
          <a className="py-2.5 hover:underline" href="#contato">Contato</a>
          <ThemeToggle />
        </nav>
      </header>

      <main>
        <section className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-12 pt-8 pb-20 sm:pt-12 sm:pb-24 md:flex-nowrap">
          <div>
            <h1 className="max-w-[17ch] text-[clamp(2.125rem,4.4vw,3.25rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-balance">
              Desenvolvo sistemas web, da interface ao banco de dados.
            </h1>
            <p className="mt-6 mb-8 max-w-[52ch] text-[19px] text-muted">
              Sou o Fabio, desenvolvedor full stack. Trabalho com TypeScript,
              React, Node.js e C#. Já criei uma plataforma para a APAE de Cerquilho
              e estou fazendo o site de uma consultoria de treino.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="btn btn-dark" href="#contato">Entrar em contato</a>
              <a className="btn" href="https://github.com/fabinhose12" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn" href="https://www.linkedin.com/in/fabioechenique/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
          <Image
            src={fabio}
            alt="Foto de Fabio Echenique"
            loading="eager"
            quality={90}
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 300px, 92vw"
            className="w-full max-w-100 rounded-xl md:w-75 md:shrink-0 lg:w-100"
          />
        </section>

        <section id="projetos" className="wrap scroll-mt-8 pb-16">
          <h2 className="mb-8 text-[32px] leading-tight font-semibold tracking-[-0.015em]">
            Projetos
          </h2>

          <article className="pb-14">
            <Image
              src={apae}
              alt="Página inicial do Sócio Contribuinte da APAE de Cerquilho"
              quality={90}
              sizes="(min-width: 1136px) 1088px, 92vw"
              className="aspect-video w-full rounded-xl object-cover object-top"
            />
            <div className="grid gap-x-16 gap-y-3 pt-7 md:grid-cols-[1fr_1.4fr]">
              <h3 className="text-[28px] leading-tight font-semibold text-balance">
                {featured.title}
              </h3>
              <div>
                <ProjectDetails {...featured} />
              </div>
            </div>
          </article>

          {projects.map(({ image, alt, ...project }) => (
            <article
              key={project.title}
              className="grid items-center gap-x-12 gap-y-7 border-t border-line py-10 md:grid-cols-[1fr_1.2fr]"
            >
              <Image
                src={image}
                alt={alt}
                quality={90}
                sizes="(min-width: 1136px) 480px, (min-width: 768px) 42vw, 92vw"
                className="w-full rounded-[10px] border border-line"
              />
              <div>
                <h3 className="mb-3 text-2xl leading-tight font-semibold">
                  {project.title}
                </h3>
                {project.status && (
                  <p className="mb-2 text-[15px] font-medium text-accent">
                    {project.status}
                  </p>
                )}
                <ProjectDetails {...project} />
              </div>
            </article>
          ))}
        </section>

        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}
