function FolderIcon({ className = "w-9 h-9" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        opacity="0.6"
        d="M2 6a2 2 0 0 1 2-2h4.2a2 2 0 0 1 1.4.6L11 6h9a2 2 0 0 1 2 2v2H2z"
      />
      <path
        fill="currentColor"
        d="M2 10h20v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"
      />
    </svg>
  );
}

export default function Home() {
  const vercelUrl = ""; // e.g. "https://my-portfolio.vercel.app"
  const languages = [
    { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", delay: "0s", extra: "" },
    { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", delay: "0.5s", extra: "" },
    { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", delay: "1s", extra: "" },
    { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", delay: "1.5s", extra: "" },
    { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", delay: "2s", extra: "" },
    { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", delay: "2.5s", extra: "invert" },
    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", delay: "3s", extra: "" },
  ];

  return (
    <main className="bg-[#012456] text-white font-mono">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      <section
        id="home"
        className="min-h-screen scroll-mt-16 px-36 py-24 flex flex-col items-center justify-center text-center"
      >
        <p className="text-2xl text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">Get-Content</span>{" "}
          <span className="text-white">home.txt</span>
        </p>
        <h1 className="mt-8 text-7xl font-bold">Hi, I’m Simon</h1>
        <p className="mt-8 text-xl text-green-400"># Welcome to my portfolio</p>
        <p className="mt-12 text-2xl text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">cd</span>{" "}
          <span className="text-white">my-portfolio</span>{" "}
          <span className="animate-pulse text-white">█</span>
        </p>
      </section>

      <section
        id="about"
        className="relative min-h-screen scroll-mt-16 px-36 py-16"
      >
        <p className="text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">Get-Content</span>{" "}
          <span className="text-white">about.txt</span>
        </p>
        <h2 className="mt-6 flex items-center gap-3 text-3xl font-bold">
          <FolderIcon className="w-9 h-9 text-red-400" />
          About Me
        </h2>
        <div className="mt-4 text-gray-200">
          <div className="flex">
            <span className="w-32 text-green-400">Name</span>
            <span>: Simon</span>
          </div>
          <div className="flex">
            <span className="w-32 text-green-400">Year</span>
            <span>: Second-year BSIT</span>
          </div>
          <div className="flex">
            <span className="w-32 text-green-400">School</span>
            <span>: Holy Cross of Davao College</span>
          </div>
          <div className="flex">
            <span className="w-32 text-green-400">Learning</span>
            <span>: Web development</span>
          </div>
        </div>

        <p className="mt-8 max-w-xl leading-relaxed text-gray-200">
          Hi, I’m Simon, a second-year BSIT student at Holy Cross of Davao
          College and the youngest of seven in my family. Passing my first year
          and making it to second year is my greatest achievement so far, and
          it pushes me to keep going. Outside of school, I love music, gaming,
          and movies, and I play the guitar when I want to relax. My goal is to
          graduate and find a job that I enjoy and that suits me.
        </p>

        <div className="mt-14">
          <p className="text-yellow-300">
            PS C:\Users\Simon&gt;{" "}
            <span className="text-cyan-300">Get-ChildItem</span>{" "}
            <span className="text-white">languages</span>
          </p>
          <h3 className="mt-4 flex items-center gap-3 text-2xl font-bold">
            <FolderIcon className="w-8 h-8 text-yellow-300" />
            Languages
          </h3>
          <div className="mt-6 flex max-w-2xl flex-wrap gap-4">
            {languages.map((language) => (
              <div
                key={language.name}
                className="float w-20 h-20 p-4 rounded-2xl bg-white/10"
                style={{ animationDelay: language.delay }}
              >
                <img
                  src={language.logo}
                  alt={language.name}
                  className={"w-full h-full " + language.extra}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="hidden xl:block absolute right-32 top-12">
          <img
            src="/profile.jpg"
            alt="Simon"
            className="w-[26rem] h-[26rem] object-cover"
            style={{
              WebkitMaskImage:
                "radial-gradient(circle at center, black 45%, transparent 72%)",
              maskImage:
                "radial-gradient(circle at center, black 45%, transparent 72%)",
            }}
          />
        </div>
      </section>

      <section id="projects" className="scroll-mt-20 px-36 py-24 min-h-screen">
        <p className="mb-4">
          <span className="text-yellow-300">PS C:\Users\Simon&gt; </span>
          <span className="text-cyan-300">Get-ChildItem </span>
          <span className="text-white">projects</span>
        </p>

        <h2 className="flex items-center gap-3 text-3xl font-bold text-white mb-6">
          <FolderIcon className="w-9 h-9 text-blue-400" />
          Projects
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className="border border-white/40 bg-white/5 p-5 rounded-md hover:border-green-400 transition-colors"
            >
              <h3 className="text-green-400 text-lg mb-2">Project {num}</h3>
              <p className="text-white/80">- coming soon</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="relative min-h-screen scroll-mt-16 px-36 py-16"
      >
        <div className="hidden xl:block absolute right-32 top-24 text-lg leading-relaxed">
          <p>
            <span className="text-fuchsia-300">▲ Next.js 16.4.6</span>{" "}
            <span className="text-gray-300">(Turbopack)</span>
          </p>
          <div className="flex text-white">
            <span className="w-32">- Local:</span>
            {vercelUrl && (
              <a
                href={vercelUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-yellow-300 hover:underline"
              >
                {vercelUrl}
              </a>
            )}
          </div>
          <p>
            <span className="text-green-400">✓</span>{" "}
            <span className="text-white">Ready in 2.0s</span>
          </p>
          <p>
            <span className="text-green-400">✓</span>{" "}
            <span className="text-white">Running next.config.mjs took 89ms</span>
          </p>
        </div>

        <p className="text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">Get-Content</span>{" "}
          <span className="text-white">contact.txt</span>
        </p>
        <h2 className="mt-6 flex items-center gap-3 text-3xl font-bold">
          <FolderIcon className="w-9 h-9 text-green-400" />
          Contact
        </h2>
        <div className="mt-4 text-gray-200">
          <div className="flex">
            <span className="w-32 text-green-400">Email</span>
            <span>
              :{" "}
              <a
                href="mailto:simon.jaca@hcdc.edu.ph"
                className="hover:text-yellow-300 hover:underline"
              >
                simon.jaca@hcdc.edu.ph
              </a>
            </span>
          </div>
          <div className="flex">
            <span className="w-32 text-green-400">GitHub</span>
            <span>
              :{" "}
              <a
                href="https://github.com/ANITAMAXXWYNNNN"
                target="_blank"
                className="hover:text-yellow-300 hover:underline"
              >
                github.com/ANITAMAXXWYNNNN
              </a>
            </span>
          </div>
        </div>
        <p className="mt-10 text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">cd</span>{" "}
          <span className="text-white">..</span>{" "}
          <span className="animate-pulse text-white">█</span>
        </p>
      </section>

      <footer className="px-36 pb-10 pt-6 text-lg">
        <p>
          <span className="text-green-400">✓</span>{" "}
          <span className="text-white">Compiled in 36ms</span>
        </p>
        <p className="text-gray-300">
          GET / <span className="text-cyan-300">200</span> in 72ms{" "}
          <span className="text-gray-400">
            (next.js: 4ms, application-code: 68ms)
          </span>
        </p>
      </footer>
    </main>
  );
}