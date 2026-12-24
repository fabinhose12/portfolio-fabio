export function Orb({ depth, className }: { depth: number; className: string }) {
  return (
    <div
      aria-hidden="true"
      data-depth={depth}
      className={`pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--color-soft),var(--color-accent))] ${className}`}
    />
  );
}
