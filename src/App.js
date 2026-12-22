import React, { useState, useEffect } from 'react';
import './App.css';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Server,
  Gamepad2,
  BrainCircuit,
  Wrench,
  Smartphone,
  Menu,
  X,
  Heart,
} from 'lucide-react';
import photoAdriana from './assets/images/photo_adri_1.png';
import project1img from './assets/images/pokeapi.png';
import project2img from './assets/images/project2.png';
import project3img from './assets/images/project3.png';
import project4img from './assets/images/project4.png';

/* SVGs decorativos del scrapbook  */
const StrawberryIcon = () => (
  <svg width="42" height="42" viewBox="0 0 64 64" className="inline-block -rotate-12 drop-shadow">
    <path
      d="M32 16 C16 16, 10 30, 14 44 C18 55, 28 58, 32 58 C36 58, 46 55, 50 44 C54 30, 48 16, 32 16 Z"
      fill="#e04f6a"
    />
    <path d="M22 18 C26 10, 38 10, 42 18 C36 16, 28 16, 22 18 Z" fill="#8cc63f" />
    <path d="M32 6 L34 15 L30 15 Z" fill="#6b9e2b" />
    <circle cx="24" cy="30" r="1.5" fill="#f9e6b3" />
    <circle cx="32" cy="27" r="1.5" fill="#f9e6b3" />
    <circle cx="40" cy="30" r="1.5" fill="#f9e6b3" />
    <circle cx="28" cy="39" r="1.5" fill="#f9e6b3" />
    <circle cx="36" cy="39" r="1.5" fill="#f9e6b3" />
    <circle cx="32" cy="48" r="1.5" fill="#f9e6b3" />
  </svg>
);

const PaperclipIcon = () => (
  <svg
    width="36"
    height="72"
    viewBox="0 0 40 80"
    className="drop-shadow-md"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M28 24 V58 C28 66.8 20.8 74 12 74 C6.5 74 2 69.5 2 64 V18 C2 10.3 8.3 4 16 4 C23.7 4 30 10.3 30 18 V52 C30 56.4 26.4 60 22 60 C17.6 60 14 56.4 14 52 V24"
      stroke="#c8374a"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

const CornerFiligree = ({ className = '' }) => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 50 50"
    className={`text-[#c8374a]/70 pointer-events-none ${className}`}
    fill="none"
  >
    <path
      d="M6 44 C6 20, 20 6, 44 6 M6 28 C14 28, 28 14, 28 6 M14 14 C18 18, 18 22, 14 22"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const WashiTape = ({ color = 'bg-[#e6b3b3]/80', className = '' }) => (
  <div
    className={`h-6 w-24 ${color} shadow-sm backdrop-blur-[1px] absolute -top-3 left-1/2 -translate-x-1/2 z-20 ${className}`}
    style={{
      clipPath: 'polygon(4% 0%, 96% 2%, 100% 98%, 0% 95%)',
    }}
  />
);

/*  Componente principal */
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: 'Pokeapi',
      description:
        'React web application that consumes the PokeAPI using Axios, with a reusable component-based architecture and state management with React Hooks.',
      tech: ['React', 'Axios', 'JavaScript', 'REST API', 'React Hooks'],
      image: project1img,
      github: 'https://github.com/AdrianaPerezL/Proyecto-React-Frontend-pokeapi.git',
      demo: 'https://pokeapi-brown-five.vercel.app/',
      tilt: '-rotate-2',
      tapeColor: 'bg-[#f2c6c2]/85',
    },
    {
      title: 'Aula 503',
      description:
        'Educational web platform built with React featuring user authentication, course management, and interactive quizzes. Implemented protected routing with React Router (useNavigate), session persistence using cookies, and API integration with Axios for user data management.',
      tech: ['React', 'React DOM', 'Axios', 'JavaScript', 'Chart.js'],
      image: project2img,
      github: 'https://github.com/AdrianaPerezL/ProyectoFinalPaginaEstudiantes.git',
      demo: 'https://proyecto-final-pagina-estudiantes.vercel.app/',
      tilt: 'rotate-1',
      tapeColor: 'bg-[#c9e4a7]/85',
    },
    {
      title: 'Car customization Roblox Game',
      description:
        'A comprehensive car customization system for Roblox, combining 3D modeling, AI-generated textures, and interactive gameplay mechanics.',
      tech: ['Lua', '3D Modeling', 'Textures', 'Blender'],
      image: project3img,
      github: 'https://github.com/AdrianaPerezL/CarCustomization.git',
      demo: 'https://drive.google.com/file/d/1yAgrr-WOsicXgTB_lFDrohpup360BlLr/view?usp=sharing',
      tilt: '-rotate-1',
      tapeColor: 'bg-[#f7e7a9]/85',
    },
    {
      title: 'Board Game Unreal Engine',
      description:
        'Collaborative card-based board game developed in Unreal Engine 5 as part of a development team. Implemented game mechanics using Blueprint visual scripting and created visual effects with Niagara particle system. Worked alongside team members on asset integration, gameplay programming, and project coordination, gaining proficiency in version control and collaborative game development workflows.',
      tech: ['Unreal Engine 5', 'Blender', 'Blueprint Visual Scripting', 'Material Editor'],
      image: project4img,
      github: 'https://github.com/Clayvets/MemoryCardGame.git',
      demo: 'https://drive.google.com/file/d/1TgS4bNI-bDXj6v8khIyxnZ8E2zjhcQ99/view?usp=sharing',
      tilt: 'rotate-2',
      tapeColor: 'bg-[#e7b5c1]/85',
    },
  ];

  const skillGroups = [
    {
      title: 'Frontend',
      icon: <Code2 size={20} />,
      badge: 'bg-[#b3d9ff] text-[#1e3a5f]',
      items: ['React (1 yr)', 'JavaScript ES6+', 'HTML5', 'CSS3 / Tailwind'],
    },
    {
      title: 'Game Dev',
      icon: <Gamepad2 size={20} />,
      badge: 'bg-[#d9c2f0] text-[#3c1f5c]',
      items: ['Blender (3D Modeling)', 'Unreal Engine 5', 'Lua Scripting'],
    },
    {
      title: 'Backend & Databases',
      icon: <Server size={20} />,
      badge: 'bg-[#c3e6b0] text-[#264d1a]',
      items: ['Python', '.NET / C# REST APIs', 'MySQL', 'MongoDB'],
    },
    {
      title: 'AI & ML',
      icon: <BrainCircuit size={20} />,
      badge: 'bg-[#f7c6d0] text-[#6b1d2e]',
      items: ['ComfyUI Workflows', 'Blender AI', 'Prompt Engineering', 'Synthetic Data'],
    },
    {
      title: 'Tools',
      icon: <Wrench size={20} />,
      badge: 'bg-[#f5dfa6] text-[#5c4310]',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Digital Ocean'],
    },
  ];

  return (
    <div className="min-h-screen bg-[#2b1e19] text-[#3b2a22] font-sans overflow-x-hidden selection:bg-[#e24e66] selection:text-white">
      {/* Header flotante */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#2b1e19]/95 backdrop-blur-md shadow-lg py-3 border-b border-[#a3d278]/30'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <a
            href="#inicio"
            className={`font-serif text-3xl font-bold tracking-wide transition ${
              scrolled ? 'text-[#d9eb8d]' : 'text-[#2b1e19]'
            }`}
          >
            Adriana Pérez
          </a>

          <nav className="hidden md:flex gap-7 text-lg font-semibold">
            {[
              ['Home', '#inicio'],
              ['About', '#sobre-mi'],
              ['Projects', '#proyectos'],
              ['Skills', '#habilidades'],
              ['Contact', '#contacto'],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={`transition hover:text-[#e24e66] ${
                  scrolled ? 'text-[#f5f2d8]' : 'text-[#2b1e19]'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden ${scrolled ? 'text-[#f5f2d8]' : 'text-[#2b1e19]'}`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#f5f2d8] border-t-2 border-[#a3d278] shadow-xl">
            <nav className="flex flex-col p-5 gap-3 font-semibold text-[#3b2a22]">
              {[
                ['Home', '#inicio'],
                ['About', '#sobre-mi'],
                ['Projects', '#proyectos'],
                ['Skills', '#habilidades'],
                ['Contact', '#contacto'],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-[#e24e66]"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Banner superior gingham con ondas */}
      <div id="inicio" className="gingham-green scallop-bottom h-28 md:h-36 w-full shadow-md" />

      {/* Sección principal tipo scrapbook: About Me + Envelope + Right Resume Sheet */}
      <section id="sobre-mi" className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* COLUMNA IZQUIERDA: Título + Sobre abierto + Foto + Contacto */}
          <div className="lg:col-span-6 relative">
            <div className="mb-8 -rotate-3 inline-flex items-center gap-3">
              <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#d9eb8d] drop-shadow-[0_3px_0_rgba(0,0,0,0.45)]">
                About Me
              </h1>
              <StrawberryIcon />
            </div>

            <div className="relative pt-10 pb-8 px-4 sm:px-6">
              <div className="bg-[#e86375] rounded-2xl shadow-2xl p-3 sm:p-5 -rotate-2 transition-transform duration-300 hover:rotate-0">
                <div className="paper-cream relative rounded-xl p-6 sm:p-8 shadow-inner border border-[#dfd5a5] -mt-12">
                  <CornerFiligree className="absolute top-2 left-2" />
                  <CornerFiligree className="absolute top-2 right-2 rotate-90" />

                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#c8374a] text-center mb-4">
                    Hello!
                  </h2>

                  <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#3b2a22]">
                    <p>
                      I’m <strong>Adriana Pérez</strong>, a Software Engineering student with over
                      two years of experience in web development, focusing mainly on frontend
                      technologies. I love building modern, functional, and scalable applications
                      with clean, efficient code.
                    </p>
                    <p>
                      I also have knowledge in technical art and game development, bridging visual
                      creativity with technical problem-solving through React, Python, and 3D tools.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex justify-between items-center text-white/90 text-xs font-medium px-2">
                  <span>Frontend Developer</span>
                  <span>React • Python • Game Dev</span>
                </div>
              </div>

              <div className="relative sm:absolute sm:-left-6 sm:bottom-8 mt-6 sm:mt-0 w-36 sm:w-40 mx-auto gingham-pink p-2.5 rounded-lg shadow-xl -rotate-6 hover:rotate-0 transition-transform duration-300 z-20">
                <div className="overflow-hidden rounded bg-white aspect-square">
                  <img
                    src={photoAdriana}
                    alt="Adriana Pérez"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="relative sm:ml-28 mt-5 gingham-yellow rounded-xl p-4 shadow-xl rotate-2 hover:rotate-0 transition-transform duration-300 border-4 border-white/80 z-10">
                <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#3b2a22]">
                  <li>
                    <a
                      href="https://github.com/AdrianaPerezL"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 hover:text-[#c8374a] transition"
                    >
                      <Github size={16} className="text-[#c8374a]" />
                      <span>@AdrianaPerezL</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/adriana-p%C3%A9rez-3b3b80214/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 hover:text-[#c8374a] transition"
                    >
                      <Linkedin size={16} className="text-[#c8374a]" />
                      <span>Adriana Pérez</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:adrianaperez1796@gmail.com"
                      className="flex items-center gap-2 hover:text-[#c8374a] transition break-all"
                    >
                      <Mail size={16} className="text-[#c8374a] shrink-0" />
                      <span>adrianaperez1796@gmail.com</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+50379115254"
                      className="flex items-center gap-2 hover:text-[#c8374a] transition"
                    >
                      <Smartphone size={16} className="text-[#c8374a]" />
                      <span>+503 7911-5254</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA*/}
          <div id="habilidades" className="lg:col-span-6 relative mt-6 lg:mt-0">
            <div className="hidden sm:block absolute -left-8 top-24 w-44 h-64 gingham-green rounded-3xl -rotate-12 shadow-lg opacity-95" />
            <div className="hidden sm:block absolute -right-6 bottom-12 w-40 h-56 gingham-green rounded-3xl rotate-12 shadow-lg opacity-95" />

            <div className="relative paper-cream rounded-md shadow-2xl p-7 sm:p-10 rotate-1 hover:rotate-0 transition-transform duration-300 border border-[#e3d9ad]">
              <div className="absolute -top-6 right-8">
                <PaperclipIcon />
              </div>

              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold text-[#c8374a] mb-2">Education</h3>
                <ul className="space-y-2 text-sm text-[#3b2a22]">
                  <li>
                    <p className="font-bold">Software Development &amp; Data Science Engineering</p>
                    <p className="text-[#5c483d]">Universidad Evangélica de El Salvador • Second year</p>
                  </li>
                  <li>
                    <p className="font-bold">Web Frontend Development</p>
                    <p className="text-[#5c483d]">Conexión • 2023</p>
                  </li>
                  <li>
                    <p className="font-bold">Full Stack Jr.</p>
                    <p className="text-[#5c483d]">Kodigo • 2022</p>
                  </li>
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold text-[#c8374a] mb-3">
                  Technical Skills
                </h3>
                <div className="space-y-3">
                  {skillGroups.map((group) => (
                    <div key={group.title}>
                      <div className="flex items-center gap-2 font-bold text-sm mb-1.5 text-[#3b2a22]">
                        <span className="text-[#c8374a]">{group.icon}</span>
                        <span>{group.title}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${group.badge}`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-dashed border-[#c8b98b]">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#c8374a] mb-1">Languages</h3>
                  <p className="text-sm">Spanish (Native) | English</p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#c8374a] mb-1">Focus</h3>
                  <p className="text-sm">Web Dev | Technical Art | Automation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Proyectos  */}
      <section id="proyectos" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#d9eb8d] drop-shadow mb-2">
            Featured Projects
          </h2>
          <p className="text-[#f5f2d8]/80 text-sm sm:text-base">
            React • Python • Roblox • Unreal Engine 5
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <article
              key={idx}
              className={`relative bg-[#fdfcf4] p-4 pb-6 rounded-sm shadow-2xl ${project.tilt} hover:rotate-0 hover:-translate-y-1 transition-all duration-300`}
            >
              <WashiTape color={project.tapeColor} />

              <div className="h-52 overflow-hidden bg-[#2b1e19]/10 mb-4 border border-[#e3d9ad]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="px-2">
                <h3 className="font-serif text-2xl font-bold text-[#c8374a] mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-[#4a372f] leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-[#eef6db] text-[#3f6212] px-2.5 py-0.5 rounded-full text-xs font-semibold border border-[#cde0a5]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-5 text-sm font-bold">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-[#3b2a22] hover:text-[#c8374a] transition"
                  >
                    <Github size={18} />
                    <span>Code</span>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-[#c8374a] hover:text-[#9c2435] transition"
                    >
                      <ExternalLink size={18} />
                      <span>Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Sección Contacto */}
      <section id="contacto" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="gingham-pink rounded-3xl p-4 sm:p-6 shadow-2xl">
          <div className="paper-cream rounded-2xl p-8 sm:p-10 text-center">
            <h2 className="font-serif text-4xl font-bold text-[#c8374a] mb-3">
              Let’s Work Together!
            </h2>
            <p className="text-[#4a372f] mb-8 max-w-lg mx-auto text-sm sm:text-base">
              I’m always open to collaborating on creative web apps, scripting, or game development
              projects.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="mailto:adrianaperez1796@gmail.com"
                className="flex items-center gap-2 bg-[#e86375] hover:bg-[#c8374a] text-white px-5 py-3 rounded-full text-sm font-semibold shadow transition"
              >
                <Mail size={18} />
                <span>adrianaperez1796@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/adriana-p%C3%A9rez-3b3b80214/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-white hover:bg-[#f4f9e8] text-[#3b2a22] px-5 py-3 rounded-full text-sm font-semibold shadow transition border border-[#e3d9ad]"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/AdrianaPerezL"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-white hover:bg-[#f4f9e8] text-[#3b2a22] px-5 py-3 rounded-full text-sm font-semibold shadow transition border border-[#e3d9ad]"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
              <a
                href="tel:+50379115254"
                className="flex items-center gap-2 bg-white hover:bg-[#f4f9e8] text-[#3b2a22] px-5 py-3 rounded-full text-sm font-semibold shadow transition border border-[#e3d9ad]"
              >
                <Smartphone size={18} />
                <span>+503 7911-5254</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#a3d278]/25 py-8 text-center text-[#f5f2d8]/80 text-sm">
        <p className="flex items-center justify-center gap-1.5">
          © 2026 Adriana Pérez • Made with{' '}
          <Heart size={15} className="text-[#e86375] fill-[#e86375]" />
        </p>
      </footer>
    </div>
  );
}
