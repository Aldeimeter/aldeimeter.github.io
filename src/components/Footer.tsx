export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
        <p>
          <span className="text-cyan">git:(main)</span>{" "}
          <span className="text-accent">✓</span> build passing
        </p>
        <p>© {new Date().getFullYear()} artem-zaitsev — exit 0</p>
      </div>
    </footer>
  );
}
