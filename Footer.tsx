export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 md:px-12 lg:pl-24 pb-10 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
        <span>© {year} Rafi Musyaffa Ahmad</span>
        <span>Built with React &amp; Framer Motion</span>
      </div>
    </footer>
  );
}
