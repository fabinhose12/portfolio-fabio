export function ContactSection() {
  return (
    <section id="contato" className="wrap py-18 sm:py-24">
      <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-semibold tracking-[-0.02em]">
        Vamos conversar?
      </h2>
      <p className="mt-4 mb-7 max-w-[52ch] text-muted">
        Estou aberto a oportunidades, colaborações ou um bom papo sobre
        tecnologia.
      </p>
      <div className="flex flex-wrap gap-3">
        <a className="btn btn-dark" href="mailto:echewfa@gmail.com">
          echewfa@gmail.com
        </a>
        <a className="btn" href="https://www.linkedin.com/in/fabioechenique/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}
