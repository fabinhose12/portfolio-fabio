const stack = [
  { area: 'Frontend', techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { area: 'Backend', techs: ['C# (.NET)', 'Node.js', 'NestJS', 'Python', 'PHP'] },
  { area: 'Bancos de Dados', techs: ['SQL Server', 'PostgreSQL'] },
];

export function AboutSection() {
  return (
    <section id="sobre" className="bg-carbon py-20 text-shell sm:py-32 dark:bg-[#0b0d0f]">
      <div className="wrap">
        <h2 className="sr-only">Sobre</h2>
        <p className="display max-w-[24ch] text-4xl leading-none sm:text-6xl lg:text-7xl">
          Estudante de Engenharia de Software e Sistemas de Informação na UniCesumar.
        </p>
        <p className="mt-9 max-w-[58ch] text-lg leading-relaxed sm:text-xl">
          Foco em código legível, tipagem estática rigorosa com TypeScript e C#,
          padronização de arquiteturas RESTful no backend e modelagem de dados
          eficiente.
        </p>

        <dl className="mt-20 grid gap-12 sm:mt-28 md:grid-cols-3">
          {stack.map(({ area, techs }) => (
            <div key={area}>
              <dt className="text-lg text-[#a3acb3]">{area}</dt>
              {techs.map((tech) => (
                <dd key={tech} className="display mt-2 text-3xl leading-tight lg:text-4xl">
                  {tech}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
