type NavItem = {
  id: string;
  label: string;
};

type NavbarProps = {
  items: NavItem[];
};

export function Navbar({ items }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="text-sm font-semibold tracking-wide text-[#002147]">
          N. BOLOHAN
        </a>
        <ul className="hidden gap-6 text-sm text-slate-700 md:flex">
          {items.map((item) => (
            <li key={item.id}>
              <a className="transition hover:text-[#002147]" href={`#${item.id}`}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
