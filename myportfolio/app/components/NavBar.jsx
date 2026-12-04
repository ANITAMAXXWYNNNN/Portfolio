export default function Navbar() {
  const links = [
    { name: "home", href: "#home" },
    { name: "about", href: "#about" },
    { name: "projects", href: "#projects" },
    { name: "contact", href: "#contact" },
  ];

  const tabs = ["Problems", "Output", "Debug Console", "Terminal", "Ports"];

  return (
    <nav className="sticky top-0 z-50 h-14 px-6 flex items-center justify-between bg-[#012456] text-white font-mono border-b-2 border-gray-400">
      <div className="flex h-full items-center gap-7 text-sm">
        {tabs.map((tab) => (
          <span
            key={tab}
            className={
              tab === "Terminal"
                ? "flex h-full items-center border-b-2 border-cyan-300 bg-white/10 px-4 text-white"
                : "text-white/60"
            }
          >
            {tab}
          </span>
        ))}
      </div>

      <div className="flex gap-6">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="px-2 py-1 hover:bg-white/10 hover:text-yellow-300"
          >
            <span className="text-cyan-300">cd</span> {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
}