export function ContactSection() {
  return (
    <section id="contato" className="bg-signal py-20 text-carbon sm:py-32">
      <div className="wrap">
        <h2 className="display text-6xl sm:text-8xl">Vamos conversar?</h2>
        <p className="mt-7 max-w-[48ch] text-lg leading-relaxed sm:text-xl">
          Estou sempre aberto a novas oportunidades, colaborações ou um bom papo
          sobre tecnologia.
        </p>
        <a
          href="mailto:echewfa@gmail.com"
          className="display mt-14 inline-block text-[clamp(2rem,8vw,7.5rem)] leading-tight underline decoration-[0.05em] underline-offset-[0.14em] hover:decoration-[0.1em]"
        >
          echewfa@gmail.com
        </a>
        <p className="mt-14 flex gap-8 text-lg">
          <a className="text-link" href="https://github.com/fabinhose12" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="text-link" href="https://www.linkedin.com/in/fabioechenique/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
      </div>
    </section>
  );
}
