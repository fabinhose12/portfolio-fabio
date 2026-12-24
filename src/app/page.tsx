import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Controller } from "@/components/Controller";
import { ThemeToggle } from "@/components/ThemeToggle";
import dualsense from "@/assets/dualsense.webp";
import feriados from "@/assets/feriados.webp";
import gtahub from "@/assets/gtahub.webp";

const routes = [
  ["POST", "/auth/login"],
  ["GET", "/tasks"],
  ["POST", "/tasks"],
  ["GET", "/tasks/:id"],
  ["PATCH", "/tasks/:id"],
  ["DELETE", "/tasks/:id"],
];

function ProjectText({
  title,
  description,
  techs,
  code,
  live,
}: {
  title: string;
  description: string;
  techs: string[];
  code: string;
  live?: string;
}) {
  return (
    <div>
      <h3 className="display text-4xl sm:text-5xl">{title}</h3>
      <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{description}</p>
      <p className="mt-4 text-base text-muted">{techs.join(", ")}</p>
      <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-lg">
        {live && (
          <a className="text-link" href={live} target="_blank" rel="noopener noreferrer" aria-label={`Abrir o site: ${title}`}>
            Abrir o site
          </a>
        )}
        <a className="text-link" href={code} target="_blank" rel="noopener noreferrer" aria-label={`Ver o código: ${title}`}>
          Ver o código
        </a>
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="bg-signal text-carbon lg:flex lg:min-h-svh lg:flex-col">
        <header className="wrap flex items-center justify-between gap-4 py-4">
          <span className="text-lg font-semibold">Fabio Echenique</span>
          <div className="flex items-center gap-6">
            <nav aria-label="Principal" className="hidden gap-7 font-medium sm:flex">
              <a className="py-2 hover:underline" href="#projetos">Projetos</a>
              <a className="py-2 hover:underline" href="#sobre">Sobre</a>
              <a className="py-2 hover:underline" href="#contato">Contato</a>
            </nav>
            <ThemeToggle />
          </div>
        </header>

        <section className="wrap grid items-center gap-12 pt-10 pb-16 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pt-4">
          <div>
            <h1 className="display text-[clamp(3.25rem,7.6vw,7.5rem)]">
              Desenvolvedor Full Stack & Backend.
            </h1>
            <p className="mt-7 max-w-[46ch] text-lg leading-relaxed sm:text-xl">
              Foco no desenvolvimento de APIs de alta performance, interfaces
              modernas e arquiteturas escaláveis utilizando TypeScript, C#,
              Node.js e ecossistema React.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 text-lg font-semibold">
              <a
                href="https://github.com/fabinhose12"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-carbon px-6 py-3.5 text-shell hover:bg-black"
              >
                <FaGithub className="size-5" aria-hidden />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/fabioechenique/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full px-6 py-3.5 ring-2 ring-carbon ring-inset hover:bg-carbon hover:text-shell"
              >
                <FaLinkedin className="size-5" aria-hidden />
                LinkedIn
              </a>
            </div>
          </div>
          <Controller />
        </section>
      </div>

      <main>
        <section id="projetos" className="wrap py-20 sm:py-32">
          <h2 className="display text-6xl sm:text-8xl">Projetos em destaque</h2>

          <article className="mt-14 grid items-end gap-8 sm:mt-20 lg:grid-cols-[2fr_1fr] lg:gap-14">
            <Image
              src={feriados}
              alt="Agenda de novembro de 2026 no Feriados Municipais SP, com os feriados marcados nos dias"
              sizes="(min-width: 1024px) 62vw, 92vw"
              className="rounded-xl"
            />
            <ProjectText
              title="Feriados Municipais SP"
              description="Projeto de extensão universitária focado em resolver demandas reais de um vendedor autônomo local, organizando feriados municipais em uma agenda visual e prática."
              techs={["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"]}
              code="https://github.com/fabinhose12/feriados-municipais-sp"
              live="https://feriados-municipais-sp.vercel.app"
            />
          </article>

          <div className="mt-24 grid gap-x-14 gap-y-24 sm:mt-36 lg:grid-cols-[5fr_7fr]">
            <article className="lg:mt-40">
              <Image
                src={dualsense}
                alt="Tela do DualSenseReader com o desenho do controle, os gatilhos, os botões e os analógicos"
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="mb-8 rounded-xl"
              />
              <ProjectText
                title="DualSenseReader"
                description="Aplicação C# de alto desempenho utilizando Fleck WebSockets e HidSharp para leitura em tempo real do comando PS5."
                techs={["C#", ".NET", "WebSockets", "HidSharp"]}
                code="https://github.com/fabinhose12/dualsense-reader"
              />
            </article>

            <article>
              <Image
                src={gtahub}
                alt="Página inicial do GTAHub, recriação de estudo da página de GTA VI"
                sizes="(min-width: 1024px) 54vw, 92vw"
                className="mb-8 rounded-xl"
              />
              <ProjectText
                title="GTAHub (Rockstar Games Clone)"
                description="Recriação fiel da página oficial de GTA VI da Rockstar Games, desenvolvida para aprofundar o domínio em layouts responsivos, estilização avançada e interatividade."
                techs={["HTML5", "CSS3", "JavaScript"]}
                code="https://github.com/fabinhose12/gtahub"
                live="https://fabinhose12.github.io/gtahub/"
              />
            </article>
          </div>

          <article className="mt-24 grid items-center gap-12 sm:mt-36 lg:grid-cols-2 lg:gap-20">
            <ProjectText
              title="Task Management System"
              description="Serviço backend moderno para gestão de tarefas com autenticação JWT e validação de dados."
              techs={["NestJS", "TypeScript", "Prisma", "JWT"]}
              code="https://github.com/fabinhose12/ToDo"
              live="https://to-do-two-peach.vercel.app"
            />
            <ul aria-label="Rotas da API" className="display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-tight">
              {routes.map(([method, path]) => (
                <li key={method + path} className="grid grid-cols-[4.2em_1fr]">
                  <span className="text-muted">{method}</span>
                  {path}
                </li>
              ))}
            </ul>
          </article>
        </section>

        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}
