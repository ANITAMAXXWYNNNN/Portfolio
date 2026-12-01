export default function Navbar() {
  const links = [
    { name: "home", href: "#home" },
    { name: "about", href: "#about" },
    { name: "projects", href: "#projects" },
    { name: "contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 h-14 px-6 flex items-center justify-between bg-[#012456] text-white font-mono border-b-2 border-gray-400">
      <a href="#home" className="text-yellow-300 font-bold">
        PS C:\Users\Simon&gt; <span className="animate-pulse text-white">█</span>
      </a>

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