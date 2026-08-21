import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Server, Globe, Menu, X, Gamepad2, BrainCircuit, Wrench, Smartphone } from 'lucide-react';
import hero2 from './assets/images/hero2.png';
import photoAdriana from './assets/images/photo_adriana_.png';
import project1img from './assets/images/pokeapi.png';
import project2img from './assets/images/project2.png';
import project3img from './assets/images/project3.png';
import project4img from './assets/images/project4.png';
import contactbackground from './assets/images/contact.png';



export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "Pokeapi",
      description: "React web application that consumes the PokeAPI using Axios, with a reusable component-based architecture and state management with React Hooks.",
      tech: ["React", "Axios", "JavaScript", "REST API", "React Hooks"],
      image: project1img,
      github: "https://github.com/AdrianaPerezL/Proyecto-React-Frontend-pokeapi.git",
      demo: "https://pokeapi-brown-five.vercel.app/"
    },
    {
      title: "Aula 503",
      description: "Educational web platform built with React featuring user authentication, course management, and interactive quizzes. Implemented protected routing with React Router (useNavigate), session persistence using cookies, and API integration with Axios for user data management.",
      tech: ["React", "React DOM", "Axios", "JavaScript", "Chart.js"],
      image: project2img,
      github: "https://github.com/AdrianaPerezL/ProyectoFinalPaginaEstudiantes.git",
      demo: "https://proyecto-final-pagina-estudiantes.vercel.app/"
    },
    {
      title: "Car customization Roblox Game",
      description: "A comprehensive car customization system for Roblox, combining 3D modeling, AI-generated textures, and interactive gameplay mechanics.",
      tech: ["Lua", "3D Modeling", "Textures", "Blender"],
      image: project3img,
      github: "https://github.com/AdrianaPerezL/CarCustomization.git",
      demo: "https://drive.google.com/file/d/1yAgrr-WOsicXgTB_lFDrohpup360BlLr/view?usp=sharing"
    },
    {
      title: "Board Game Unreal Engine",
      description: "Collaborative card-based board game developed in Unreal Engine 5 as part of a development team. Implemented game mechanics using Blueprint visual scripting and created visual effects with Niagara particle system. Worked alongside team members on asset integration, gameplay programming, and project coordination, gaining proficiency in version control and collaborative game development workflows.",
      tech: ["Unreal Engine 5", "Blender", "Blueprint Visual Scripting", "Material Editor"],
      image: project4img,
      github: "https://github.com/Clayvets/MemoryCardGame.git",
      demo: "https://drive.google.com/file/d/1TgS4bNI-bDXj6v8khIyxnZ8E2zjhcQ99/view?usp=sharing"
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
        }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <h1 className={`text-2xl font-bold transition-all ${scrolled ? 'text-purple-900' : 'text-white'
            }`}>
            Adriana Pérez
          </h1>
          <nav className="hidden md:flex gap-8">
            <a href="#inicio" className={`hover:text-purple-600 transition font-medium ${scrolled ? 'text-gray-800' : 'text-white'
              }`}>Home</a>
            <a href="#sobre-mi" className={`hover:text-purple-600 transition font-medium ${scrolled ? 'text-gray-800' : 'text-white'
              }`}>About</a>
            <a href="#proyectos" className={`hover:text-purple-600 transition font-medium ${scrolled ? 'text-gray-800' : 'text-white'
              }`}>Projects</a>
            <a href="#habilidades" className={`hover:text-purple-600 transition font-medium ${scrolled ? 'text-gray-800' : 'text-white'
              }`}>Skills</a>
            <a href="#contacto" className={`hover:text-purple-600 transition font-medium ${scrolled ? 'text-gray-800' : 'text-white'
              }`}>Contact</a>
          </nav>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden ${scrolled ? 'text-gray-800' : 'text-white'}`}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <nav className="flex flex-col p-6 gap-4">
              <a href="#inicio" className="text-gray-800 hover:text-purple-600 font-medium" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="#sobre-mi" className="text-gray-800 hover:text-purple-600 font-medium" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#proyectos" className="text-gray-800 hover:text-purple-600 font-medium" onClick={() => setMenuOpen(false)}>Projects</a>
              <a href="#habilidades" className="text-gray-800 hover:text-purple-600 font-medium" onClick={() => setMenuOpen(false)}>Skills</a>
              <a href="#contacto" className="text-gray-800 hover:text-purple-600 font-medium" onClick={() => setMenuOpen(false)}>Contact</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}

      <section id="inicio" className="relative min-h-screen bg-[#b6b0ee] flex items-center justify-center overflow-hidden">

        {/* Estrellas decorativas */}
        <div className="absolute top-20 left-20 text-purple-600 text-4xl animate-pulse">✦</div>
        <div className="absolute top-32 right-32 text-purple-600 text-2xl animate-pulse delay-100">✦</div>
        <div className="absolute bottom-40 left-40 text-purple-600 text-3xl animate-pulse delay-200">✦</div>
        <div className="absolute bottom-32 right-24 text-purple-600 text-2xl animate-pulse delay-300">✦</div>
        <div className="absolute top-1/2 left-32 text-purple-600 text-xl animate-pulse">✦</div>
        <div className="absolute top-1/3 right-40 text-purple-600 text-2xl animate-pulse delay-150">✦</div>

        <div className="container mx-auto px-6 py-20 text-center relative z-10">

          {/* Imagen de Adriana Pérez */}
          <div className="mb-12">
            <img
              src={hero2}
              alt="Adriana Pérez"
              className="w-full max-w-5xl mx-auto"
            />
          </div>

          <p className="text-2xl md:text-2xl text-purple-900 mb-4 font-bold">
            Frontend Developer
          </p>
          <p className="text-lg text-purple-800 mb-12 max-w-2xl mx-auto">
            React • Python • Game development
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="#proyectos" className="bg-purple-900 hover:bg-purple-800 text-white px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 shadow-xl">
              See Projects
            </a>
            <a href="#contacto" className="bg-white hover:bg-purple-50 text-purple-900 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 shadow-xl">
              Contact
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://www.linkedin.com/in/adriana-p%C3%A9rez-3b3b80214/"
              className="flex items-center gap-2 bg-white text-purple-900 px-6 py-3 rounded-full text-sm hover:bg-purple-50 transition transform hover:scale-105 shadow-lg">
              <Linkedin size={20} />
              <span>Adriana Pérez</span>
            </a>
            <a href="mailto:adrianaperez1796@gmail.com"
              className="flex items-center gap-2 bg-white text-purple-900 px-6 py-3 rounded-full text-sm hover:bg-purple-50 transition transform hover:scale-105 shadow-lg">
              <Mail size={20} />
              <span>adrianaperez1796@gmail.com</span>
            </a>
            <a href="https://github.com/AdrianaPerezL"
              className="flex items-center gap-2 bg-white text-purple-900 px-6 py-3 rounded-full text-sm hover:bg-purple-50 transition transform hover:scale-105 shadow-lg">
              <Github size={20} />
              <span>@AdrianaPerezL</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre-mi" className="py-20 bg-[#ffffff]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <div className="w-96 h-96  rounded-3xl flex items-center justify-center text-9xl mb-8 transform rotate-3 hover:rotate-0 transition mx-auto md:mx-0">
                <img
                  src={photoAdriana}
                  alt="Adriana Pérez"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div>
              <h2 className="font-display text-5xl font-bold text-purple-900 mb-6">About</h2>
              <div className="space-y-4 text-purple-900 text-lg">
                <p className="leading-relaxed">
                  I’m a Software Engineering student with over two years of experience in web development, focusing mainly on frontend technologies. I’m passionate about creating modern, functional, and scalable applications, combining user-centered design with clean and efficient code
                </p>
                <p className="leading-relaxed">
                  I have knowledge in technical art and a growing interest in game development, allowing me to bridge the gap between visual creativity and technical problem-solving.                </p>
                <p className="leading-relaxed">
                  My goal is to transform ideas into clean, efficient code while continuously learning and tackling new technical challenges. I’m currently exploring areas such as web development, scripting, asset optimization, and process automation, aiming to expand my skills and contribute to innovative, creative projects.
                </p>
              </div>

              <div className="mt-8 bg-[#f2ecef] rounded-3xl p-6 shadow-xl">
                <h3 className="font-display text-2xl font-bold text-purple-900 mb-4">Education</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold text-purple-900">Software Development and Data Science Engineering</p>
                    <p className="text-purple-700 text-sm">Universidad Evangélica de El Salvador • Second year</p>
                  </div>
                  <div>
                    <p className="font-semibold text-purple-900">Web frontend development</p>
                    <p className="text-purple-700 text-sm">Conexión • 2023</p>
                  </div>
                  <div>
                    <p className="font-semibold text-purple-900">Full Stack Jr.</p>
                    <p className="text-purple-700 text-sm">Kodigo • 2022</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="proyectos" className="py-20 bg-[#b6b0ee] relative overflow-hidden">
        <div className="absolute top-20 left-20 text-white text-3xl animate-pulse">✦</div>
        <div className="absolute bottom-32 right-32 text-white text-2xl animate-pulse delay-100">✦</div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-7xl md:text-6xl font-bold text-purple-900 mb-4">Projects</h2>
            <p className="text-xl text-purple-700">Full Stack • React + Python + Game development</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition transform hover:-translate-y-2">
                {project.image ? (
                  <div className="h-56 relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className={`h-56 bg-gradient-to-br ${project.color} flex items-center justify-center text-white text-8xl`}>
                    {project.emoji}
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-purple-900 mb-3">{project.title}</h3>
                  <p className="text-purple-700 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a href={project.github} className="flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold transition">
                      <Github size={20} />
                      <span>Code</span>
                    </a>
                    {project.demo && (
                      <a href={project.demo} className="flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold transition">
                        <ExternalLink size={20} />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="habilidades" className="py-20 bg-[#f2ecef] via-orange-100 to-orange-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl md:text-6xl font-bold text-purple-900 mb-4">Technical Skills</h2>
            <p className="text-xl text-purple-700">Technical skills I use to build my projects</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

            {/* Frontend */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Code2 size={32} />
                </div>
                <h3 className="text-3xl font-bold text-purple-900">Frontend</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-xl p-4 text-center hover:bg-blue-100 transition">
                  <p className="font-bold text-blue-900">React</p>
                  <p className="text-xs text-blue-700">1 year</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 text-center hover:bg-blue-100 transition">
                  <p className="font-bold text-blue-900">JavaScript</p>
                  <p className="text-xs text-blue-700">ES6+</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 text-center hover:bg-blue-100 transition">
                  <p className="font-bold text-blue-900">HTML5</p>
                  <p className="text-xs text-blue-700">Advanced</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 text-center hover:bg-blue-100 transition">
                  <p className="font-bold text-blue-900">CSS3</p>
                  <p className="text-xs text-blue-700">Tailwind</p>
                </div>
              </div>
            </div>

            {/* Game Development */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Gamepad2 size={32} />
                </div>
                <h3 className="text-3xl font-bold text-purple-900">Game Dev</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-purple-50 rounded-xl p-4 text-center hover:bg-purple-100 transition">
                  <p className="font-bold text-purple-900">Blender</p>
                  <p className="text-xs text-purple-700">3D Modeling</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center hover:bg-purple-100 transition">
                  <p className="font-bold text-purple-900">Unreal Engine</p>
                  <p className="text-xs text-purple-700">Game Engine</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center hover:bg-purple-100 transition col-span-2">
                  <p className="font-bold text-purple-900">Lua</p>
                  <p className="text-xs text-purple-700">Scripting</p>
                </div>
              </div>
            </div>

            {/* Backend & CMS */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Server size={32} />
                </div>
                <h3 className="text-3xl font-bold text-purple-900">Backend & Databases</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-50 rounded-xl p-4 text-center hover:bg-green-100 transition">
                  <p className="font-bold text-green-900">Python</p>
                  <p className="text-xs text-green-700">Scripting</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4 text-center hover:bg-green-100 transition">
                  <p className="font-bold text-green-900">.NET/C#</p>
                  <p className="text-xs text-green-700">REST API Development</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4 text-center hover:bg-green-100 transition">
                  <p className="font-bold text-green-900">MySQL</p>
                  <p className="text-xs text-green-700">Relational Database</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4 text-center hover:bg-green-100 transition">
                  <p className="font-bold text-green-900">MongoDB</p>
                  <p className="text-xs text-green-700">NoSQL Database</p>
                </div>
              </div>
            </div>

            {/* AI */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <BrainCircuit size={32} />
                </div>
                <h3 className="text-3xl font-bold text-purple-900">AI & ML</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-pink-50 rounded-xl p-4 text-center hover:bg-pink-100 transition">
                  <p className="font-bold text-pink-900">ComfyUI</p>
                  <p className="text-xs text-pink-700">Workflows</p>
                </div>
                <div className="bg-pink-50 rounded-xl p-4 text-center hover:bg-pink-100 transition">
                  <p className="font-bold text-pink-900">Blender AI</p>
                  <p className="text-xs text-pink-700">Integration</p>
                </div>
                <div className="bg-pink-50 rounded-xl p-4 text-center hover:bg-pink-100 transition">
                  <p className="font-bold text-pink-900">Prompt Eng</p>
                  <p className="text-xs text-pink-700">AI Prompting</p>
                </div>
                <div className="bg-pink-50 rounded-xl p-4 text-center hover:bg-pink-100 transition">
                  <p className="font-bold text-pink-900">Synthetic Data</p>
                  <p className="text-xs text-pink-700">Generation</p>
                </div>
              </div>
            </div>


            {/* Tools */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition md:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-fuchsia-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Wrench size={32} />
                </div>
                <h3 className="text-3xl font-bold text-purple-900">Tools</h3>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                <div className="bg-fuchsia-50 rounded-xl p-4 text-center hover:bg-fuchsia-100 transition">
                  <p className="font-bold text-fuchsia-900">Git</p>
                  <p className="text-xs text-fuchsia-700">Version Control</p>
                </div>
                <div className="bg-fuchsia-50 rounded-xl p-4 text-center hover:bg-fuchsia-100 transition">
                  <p className="font-bold text-fuchsia-900">GitHub</p>
                  <p className="text-xs text-fuchsia-700">Portfolio</p>
                </div>
                <div className="bg-fuchsia-50 rounded-xl p-4 text-center hover:bg-fuchsia-100 transition">
                  <p className="font-bold text-fuchsia-900">VS Code</p>
                  <p className="text-xs text-fuchsia-700">IDE</p>
                </div>
                <div className="bg-fuchsia-50 rounded-xl p-4 text-center hover:bg-fuchsia-100 transition">
                  <p className="font-bold text-fuchsia-900">Postman</p>
                  <p className="text-xs text-fuchsia-700">API Testing</p>
                </div>
                <div className="bg-fuchsia-50 rounded-xl p-4 text-center hover:bg-fuchsia-100 transition">
                  <p className="font-bold text-fuchsia-900">Digital Ocean</p>
                  <p className="text-xs text-fuchsia-700">Cloud</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contacto" className="py-32 bg-[#b6b0ee] relative overflow-hidden min-h-screen flex items-center"
      >

        {/* Estrellas decorativas */}
        <div className="absolute top-20 left-20 text-purple-600 text-5xl animate-pulse z-10">✦</div>
        <div className="absolute top-32 right-32 text-purple-600 text-4xl animate-pulse delay-100 z-10">✦</div>
        <div className="absolute bottom-32 left-32 text-purple-600 text-4xl animate-pulse delay-200 z-10">✦</div>
        <div className="absolute bottom-40 right-24 text-purple-600 text-3xl animate-pulse delay-300 z-10">✦</div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            <div className="flex justify-center md:justify-start">
              <img
                src={contactbackground}
                alt="Let's work together"
                className="w-full max-w-sm md:max-w-2xl"
              />
            </div>
            <div className="flex flex-col gap-6 w-full max-w-md md:max-w-lg mx-auto md:mx-0">

              <a href="mailto:adrianaperez1796@gmail.com"
                className="flex items-center justify-center gap-4 bg-white text-purple-900 px-8 py-5 rounded-full text-sm md:text-lg hover:bg-purple-50 transition transform hover:scale-105 shadow-xl">
                <Mail size={24} />
                <span className="font-semibold">adrianaperez1796@gmail.com</span>
              </a>

              <a href="https://www.linkedin.com/in/adriana-pérez-3b3b80214"
                className="flex items-center justify-center gap-4 bg-white text-purple-900 px-8 py-5 rounded-full text-base md:text-lg hover:bg-purple-50 transition transform hover:scale-105 shadow-xl">
                <Linkedin size={24} />
                <span className="font-semibold">Adriana Pérez</span>
              </a>

              <a href="https://github.com/AdrianaPerezL"
                className="flex items-center justify-center gap-4 bg-white text-purple-900 px-8 py-5 rounded-full text-base md:text-lg hover:bg-purple-50 transition transform hover:scale-105 shadow-xl">
                <Github size={24} />
                <span className="font-semibold">AdrianaPerezL</span>
              </a>

              <a href="tel:+50379115254"
                className="flex items-center justify-center gap-4 bg-white text-purple-900 px-8 py-5 rounded-full text-base md:text-lg hover:bg-purple-50 transition transform hover:scale-105 shadow-xl">
                <Smartphone size={24} />
                <span className="font-semibold">+503 7911-5254</span>
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#545454] text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-purple-200">© 2025 Adriana Pérez • Made with ❤️</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="https://github.com/AdrianaPerezL" className="hover:text-purple-300 transition">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/adriana-pérez-3b3b80214" className="hover:text-purple-300 transition">
              <Linkedin size={24} />
            </a>
            <a href="mailto:adrianaperez1796@gmail.com" className="hover:text-purple-300 transition">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}