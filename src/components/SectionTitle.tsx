export function SectionTitle({ label, children }: { label: string; children: string }) {
  return (
    <>
      <p className="mb-4.5 flex items-center gap-3.5 text-base font-semibold text-soft">
        <span aria-hidden="true" className="h-0.5 w-11 bg-accent" />
        {label}
      </p>
      <h2 className="heading">{children}</h2>
    </>
  );
}
