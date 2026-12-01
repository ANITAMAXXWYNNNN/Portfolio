export default function Home() {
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
          50% { transform: translateY(-15px); }
        }
        .float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      <section
        id="home"
        className="min-h-screen scroll-mt-16 px-36 py-24 flex flex-col items-center justify-center text-center border-b-2 border-gray-400"
      >
        <p className="text-2xl text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">Get-Content</span>{" "}
          <span className="text-white">home.txt</span>
        </p>
        <h1 className="mt-8 text-7xl font-bold">Hi, I’m Simon</h1>
        <p className="mt-8 text-xl text-green-400"># Welcome to my portfolio</p>
        <p className="mt-12 text-2xl text-yellow-300">
          PS C:\Users\Simon&gt; <span className="animate-pulse text-white">█</span>
        </p>
      </section>

      <section
        id="about"
        className="relative min-h-screen scroll-mt-16 px-36 py-16 border-b-2 border-gray-400"
      >
        <p className="text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">Get-Content</span>{" "}
          <span className="text-white">about.txt</span>
        </p>
        <h2 className="mt-6 text-3xl font-bold">About Me</h2>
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

        <div className="hidden xl:flex absolute right-32 top-1/2 -translate-y-1/2 w-[28rem] flex-wrap justify-center gap-8">
          {languages.map((language) => (
            <div
              key={language.name}
              className="float w-32 h-32 p-5 rounded-3xl bg-white/10"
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
      </section>

      <section
        id="projects"
        className="min-h-screen scroll-mt-16 px-36 py-16 border-b-2 border-gray-400"
      >
        <p className="text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">Get-ChildItem</span>{" "}
          <span className="text-white">projects</span>
        </p>
        <h2 className="mt-6 text-3xl font-bold">Projects</h2>
        <div className="mt-4 text-gray-200">
          <p>
            <span className="text-green-400">Project 1</span> - coming soon
          </p>
          <p>
            <span className="text-green-400">Project 2</span> - coming soon
          </p>
        </div>
        <p className="mt-6 text-green-400"># My projects will show up here</p>
      </section>

      <section id="contact" className="min-h-screen scroll-mt-16 px-36 py-16">
        <p className="text-yellow-300">
          PS C:\Users\Simon&gt; <span className="text-cyan-300">Get-Content</span>{" "}
          <span className="text-white">contact.txt</span>
        </p>
        <h2 className="mt-6 text-3xl font-bold">Contact</h2>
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
          PS C:\Users\Simon&gt; <span className="animate-pulse text-white">█</span>
        </p>
      </section>
    </main>
  );
}