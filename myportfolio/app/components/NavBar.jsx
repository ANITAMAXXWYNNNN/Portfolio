export default function Navbar() {
  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 h-14 px-6 flex items-center justify-between bg-[#012456] text-white border-b border-white/20">
      <a href="#home" className="text-lg font-semibold">
        Simon
      </a>

      <div className="flex gap-6">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="px-2 py-1 text-white/70 transition hover:text-white"
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
}