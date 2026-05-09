export function Nav() {
  return (
    <nav className="sticky top-0 z-30 backdrop-blur bg-ink/70 border-b border-line">
      <div className="container-x flex items-center justify-between h-14">
        <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="text-xl">⛽</span>
          <span className="hidden sm:inline">Predictable Prices</span>
        </a>
        <div className="hidden md:flex items-center gap-1 text-sm">
          <NavLink href="#headline">Result</NavLink>
          <NavLink href="#hourly">Hourly</NavLink>
          <NavLink href="#region">Regions</NavLink>
          <NavLink href="#brand">Brands</NavLink>
          <NavLink href="#calc">Calculator</NavLink>
        </div>
        <a
          href="https://www.zew.de/fileadmin/FTP/gutachten/ZEW-DICE-Analysis-Predictable-Prices-Higher-Margins-April2026.pdf"
          target="_blank"
          rel="noreferrer"
          className="text-xs px-3 py-1.5 rounded-full bg-gold text-ink font-semibold hover:brightness-110 transition"
        >
          Paper ↗
        </a>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="px-3 py-1.5 rounded-full text-zinc-300 hover:text-white hover:bg-white/5 transition"
    >
      {children}
    </a>
  );
}
