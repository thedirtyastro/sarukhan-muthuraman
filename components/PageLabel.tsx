export default function PageLabel({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
      {children}
    </p>
  );
}
