const stack = [
  { area: 'Front-end', techs: 'React, Next.js, TypeScript, Tailwind CSS' },
  { area: 'Back-end', techs: 'C# (.NET), Node.js, NestJS, Python, PHP' },
  { area: 'Bancos de dados', techs: 'PostgreSQL, SQL Server' },
];

export function AboutSection() {
  return (
    <section id="sobre" className="bg-soft">
      <div className="wrap grid gap-x-20 gap-y-12 py-16 sm:py-22 md:grid-cols-2">
        <div>
          <h2 className="mb-5 text-[32px] leading-tight font-semibold tracking-[-0.015em]">
            Sobre
          </h2>
          <p className="max-w-[52ch]">
            Estou no 7º semestre na Anhanguera, onde estudo Engenharia de
            Software e Sistemas de Informação. Meu foco é código legível, tipagem estática com TypeScript e C#, APIs REST bem
            organizadas e modelagem de dados eficiente.
          </p>
        </div>
        <dl className="divide-y divide-line">
          {stack.map(({ area, techs }) => (
            <div key={area} className="py-4.5 first:pt-0">
              <dt className="font-semibold">{area}</dt>
              <dd className="mt-1 text-muted">{techs}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
