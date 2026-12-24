import Image, { type StaticImageData } from "next/image";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import apae from "@/assets/apae.webp";
import dualsense from "@/assets/dualsense.webp";
import feriados from "@/assets/feriados.webp";

type Project = {
  title: string;
  description: string;
  techs: string;
  code: string;
  live?: string;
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
    title: "Feriados Municipais SP",
    description:
      "Agenda que reúne feriados municipais, estaduais e nacionais. Nasceu da necessidade de um vendedor autônomo local.",
    techs: "Next.js, TypeScript, PostgreSQL",
    code: "https://github.com/fabinhose12/feriados-municipais-sp",
    live: "https://feriados-municipais-sp.vercel.app",
    image: feriados,
    alt: "Agenda de novembro de 2026 com os feriados marcados",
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
];

const others: Project[] = [
  {
    title: "Task Management System",
    description:
      "API de gestão de tarefas com autenticação JWT, validação de dados e documentação Swagger.",
    techs: "NestJS, TypeScript, Prisma",
    code: "https://github.com/fabinhose12/ToDo",
    live: "https://to-do-two-peach.vercel.app",
  },
  {
    title: "GTAHub",
    description:
      "Estudo de front-end que recria a página de GTA VI para praticar layout responsivo e interação.",
    techs: "HTML, CSS, JavaScript",
    code: "https://github.com/fabinhose12/gtahub",
    live: "https://fabinhose12.github.io/gtahub/",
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
        <a className={link} href={code} target="_blank" rel="noopener noreferrer" aria-label={`Ver código: ${title}`}>
          Ver código
        </a>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <>
      <header className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5">
        <span className="font-semibold">Fabio Echenique</span>
        <nav aria-label="Principal" className="flex gap-6 text-base">
          <a className="py-2.5 hover:underline" href="#projetos">Projetos</a>
          <a className="py-2.5 hover:underline" href="#sobre">Sobre</a>
          <a className="py-2.5 hover:underline" href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        <section className="wrap pt-12 pb-20 sm:pt-18 sm:pb-26">
          <h1 className="max-w-[17ch] text-[clamp(2.125rem,4.4vw,3.25rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-balance">
            Desenvolvo sistemas web, da interface ao banco de dados.
          </h1>
          <p className="mt-6 mb-8 max-w-[52ch] text-[19px] text-muted">
            Sou o Fabio, desenvolvedor full stack. Trabalho com TypeScript,
            React, Node.js e C#, e já criei projetos para uma instituição e um
            vendedor autônomo.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-dark" href="#contato">Entrar em contato</a>
            <a className="btn" href="https://github.com/fabinhose12" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn" href="https://www.linkedin.com/in/fabioechenique/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </section>

        <section id="projetos" className="wrap scroll-mt-8 pb-16">
          <h2 className="mb-8 text-[32px] leading-tight font-semibold tracking-[-0.015em]">
            Projetos
          </h2>

          <article className="pb-14">
            <Image
              src={apae}
              alt="Página inicial do Sócio Contribuinte da APAE de Cerquilho"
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
                sizes="(min-width: 1136px) 480px, (min-width: 768px) 42vw, 92vw"
                className="w-full rounded-[10px]"
              />
              <div>
                <h3 className="mb-3 text-2xl leading-tight font-semibold">
                  {project.title}
                </h3>
                <ProjectDetails {...project} />
              </div>
            </article>
          ))}

          <div className="grid gap-x-16 border-t border-line md:grid-cols-2">
            {others.map((project) => (
              <article key={project.title} className="pt-9 pb-3">
                <h3 className="mb-2.5 text-xl font-semibold">{project.title}</h3>
                <ProjectDetails {...project} />
              </article>
            ))}
          </div>
        </section>

        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}
