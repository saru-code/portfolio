import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Database, 
  Layout, 
  ChevronRight,
  User,
  Briefcase,
  GraduationCap,
  Sparkles
} from "lucide-react";

const projects = [
  {
    title: "Distributed Task Scheduler",
    description: "A high-performance task scheduler built with Go and Redis, capable of handling millions of jobs with priority queuing and retry logic.",
    tech: ["Go", "Redis", "Docker", "gRPC"],
    link: "#",
    github: "#"
  },
  {
    title: "AI Code Reviewer",
    description: "An automated code review tool that uses LLMs to identify security vulnerabilities and suggest performance optimizations in pull requests.",
    tech: ["Python", "PyTorch", "FastAPI", "React"],
    link: "#",
    github: "#"
  },
  {
    title: "Blockchain Voting System",
    description: "A secure, transparent voting platform built on Ethereum, ensuring immutability and anonymity for university elections.",
    tech: ["Solidity", "Hardhat", "Ethers.js", "Next.js"],
    link: "#",
    github: "#"
  }
];

const skills = [
  { category: "Languages", items: ["TypeScript", "Python", "Go", "C++", "SQL"] },
  { category: "Data Science", items: ["Pandas", "NumPy", "Scikit-learn", "Data Analysis", "Visualization"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "Redis"] }
];

const experience = [
  {
    role: "Software Engineering Intern",
    company: "TechCorp Solutions",
    period: "June 2025 - Present",
    description: "Developing scalable microservices and optimizing database queries for high-traffic applications."
  },
  {
    role: "Open Source Contributor",
    company: "Various Projects",
    period: "2024 - Present",
    description: "Contributing to various open-source tools in the cloud-native ecosystem."
  }
];

export default function App() {
  return (
    <div className="min-h-screen selection:bg-zinc-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between glass rounded-full px-6 py-3">
          <span className="font-mono text-zinc-100 font-bold tracking-tighter text-xl">SG.</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-zinc-100 transition-colors">About</a>
            <a href="#skills" className="hover:text-zinc-100 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-zinc-100 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-zinc-100 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-32">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-zinc-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="space-y-6 max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 text-xs font-mono text-zinc-400"
            >
              <Sparkles size={12} className="text-zinc-100" />
              Available for new opportunities
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-gradient leading-[1.1]"
            >
              Suraj Gunjkar. <br />
              <span className="text-zinc-600">Building systems for the next web.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-zinc-500 max-w-2xl leading-relaxed"
            >
              2nd-year Computer Science Engineering student at S. B. Jain Institute, 
              specializing in Data Science and building scalable digital systems.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button className="px-6 py-3 bg-zinc-100 text-zinc-900 rounded-full font-medium hover:bg-zinc-200 transition-all flex items-center gap-2 group">
                View Projects 
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-6 py-3 glass rounded-full font-medium hover:bg-zinc-800 transition-all flex items-center gap-2">
                Download CV
              </button>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-zinc-100">
              <User size={20} />
              <h2 className="text-2xl font-bold">About Me</h2>
            </div>
            <div className="space-y-4 text-zinc-500 leading-relaxed">
              <p>
                I'm a passionate Computer Science Engineering student with a deep interest 
                in how complex systems work under the hood. My journey in tech started 
                with curiosity about software architecture and has evolved into a 
                focus on building scalable, resilient applications.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or reading about the 
                latest advancements in AI and cloud computing.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-6 rounded-3xl space-y-2">
              <GraduationCap className="text-zinc-100" />
              <h3 className="font-bold text-zinc-100">Education</h3>
              <p className="text-sm text-zinc-500">B.E. in CSE (2nd Year)</p>
              <p className="text-xs text-zinc-600">S. B. Jain Institute of Technology, Management and Research</p>
            </div>
            <div className="glass p-6 rounded-3xl space-y-2">
              <Sparkles className="text-zinc-100" />
              <h3 className="font-bold text-zinc-100">Certifications</h3>
              <p className="text-sm text-zinc-500">Data Science Professional</p>
              <p className="text-xs text-zinc-600">Completed Comprehensive Course</p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-12">
          <div className="flex items-center gap-3 text-zinc-100">
            <Terminal size={20} />
            <h2 className="text-2xl font-bold">Technical Arsenal</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, i) => (
              <motion.div 
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass p-6 rounded-3xl space-y-4"
              >
                <div className="flex items-center gap-2 text-zinc-100 font-mono text-sm uppercase tracking-wider">
                  {i === 0 && <Code2 size={16} />}
                  {i === 1 && <Layout size={16} />}
                  {i === 2 && <Database size={16} />}
                  {i === 3 && <Cpu size={16} />}
                  {skill.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map(item => (
                    <span key={item} className="px-3 py-1 bg-zinc-800/50 rounded-full text-xs text-zinc-400 border border-zinc-700/50">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-zinc-100">
              <Code2 size={20} />
              <h2 className="text-2xl font-bold">Featured Projects</h2>
            </div>
            <a href="#" className="text-sm text-zinc-500 hover:text-zinc-100 transition-colors flex items-center gap-1">
              View all <ChevronRight size={14} />
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div 
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative glass rounded-3xl overflow-hidden flex flex-col"
              >
                <div className="p-8 space-y-4 flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-zinc-100 group-hover:text-zinc-300 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-3 text-zinc-500">
                      <a href={project.github} className="hover:text-zinc-100 transition-colors"><Github size={18} /></a>
                      <a href={project.link} className="hover:text-zinc-100 transition-colors"><ExternalLink size={18} /></a>
                    </div>
                  </div>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="h-1 w-0 bg-zinc-100 group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="space-y-12">
          <div className="flex items-center gap-3 text-zinc-100">
            <Briefcase size={20} />
            <h2 className="text-2xl font-bold">Experience</h2>
          </div>
          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div 
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-zinc-800 space-y-2"
              >
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-zinc-100" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-zinc-100">{exp.role}</h3>
                  <span className="text-xs font-mono text-zinc-600">{exp.period}</span>
                </div>
                <p className="text-zinc-400 font-medium">{exp.company}</p>
                <p className="text-zinc-500 text-sm max-w-2xl">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="glass rounded-[40px] p-12 md:p-24 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-zinc-500/5 to-transparent pointer-events-none" />
          <div className="space-y-4 max-w-xl mx-auto relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Let's build something together.</h2>
            <p className="text-zinc-500">
              I'm always open to discussing new projects, creative ideas or 
              opportunities to be part of your visions.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <a 
              href="mailto:surajgunjkar315@gmail.com" 
              className="px-8 py-4 bg-zinc-100 text-zinc-900 rounded-full font-bold hover:bg-zinc-200 transition-all flex items-center gap-2"
            >
              <Mail size={20} />
              Get in touch
            </a>
            <div className="flex items-center gap-2">
              <a href="https://github.com" className="p-4 glass rounded-full hover:bg-zinc-800 transition-colors">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" className="p-4 glass rounded-full hover:bg-zinc-800 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-12 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-zinc-600">
        <p>© 2026 Suraj Gunjkar. Built with React & Tailwind.</p>
        <div className="flex items-center gap-8">
          <a href="#" className="hover:text-zinc-100 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-100 transition-colors">Terms</a>
          <a href="mailto:surajgunjkar315@gmail.com" className="hover:text-zinc-100 transition-colors">Email</a>
        </div>
      </footer>
    </div>
  );
}
