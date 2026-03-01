import { motion } from 'motion/react';
import { Menu, X, Github, Linkedin, Twitter, Mail, Code2, Briefcase, Users, Layout, Smartphone, Palette, Globe, Cpu, Terminal, Database, ArrowRight, Monitor, SmartphoneIcon, BookOpen, GraduationCap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-dark/80 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter"
        >
          <span className="text-gradient uppercase">Haris Developer</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/70 hover:text-primary transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-dark border-b border-white/5 p-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/70 hover:text-primary"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-6">
            Building <span className="text-gradient">Intelligent</span> <br />
            Digital Experiences.
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            I'm a full-stack engineer and designer dedicated to crafting seamless, 
            high-performance digital solutions that push the boundaries of innovation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient rounded-full font-semibold text-dark glow"
            >
              Hire Me
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-full font-semibold hover:bg-white/5 transition-colors"
            >
              View Projects
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function About() {
  const stats = [
    { icon: <Briefcase size={20} />, label: 'Experience', value: '5+ Years', color: 'from-blue-400 to-cyan-400' },
    { icon: <Code2 size={20} />, label: 'Projects', value: '50+', color: 'from-purple-400 to-pink-400' },
    { icon: <Users size={20} />, label: 'Students', value: '1000+', color: 'from-emerald-400 to-teal-400' },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              animate={{ 
                y: [0, -20, 0],
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative z-10"
            >
              <div className="aspect-square max-w-[450px] mx-auto rounded-[25px] glass p-3 shadow-2xl relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-[22px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                  src="https://picsum.photos/seed/dev-pro/800/800"
                  alt="Profile"
                  className="w-full h-full object-cover rounded-[22px] grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4"
            >
              Discovery
            </motion.span>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Passionate <br />
              <span className="text-gradient">Developer & Educator</span>
            </h2>
            
            <p className="text-white/60 text-lg mb-10 leading-relaxed max-w-xl">
              I specialize in building high-end digital products with a focus on 
              performance and user experience. My dual background as a developer 
              and educator allows me to approach problems with both technical 
              rigor and a clear communication style.
            </p>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-3 gap-6 mb-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="glass p-6 rounded-2xl group hover:border-primary/30 transition-colors"
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br opacity-80 group-hover:opacity-100 transition-opacity shadow-lg",
                    stat.color
                  )}>
                    <div className="text-dark">{stat.icon}</div>
                  </div>
                  <p className="text-2xl font-bold mb-1">{stat.value}</p>
                  <p className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 glass px-5 py-3 rounded-full">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-white/80">Available for new projects</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const skillCategories = [
  {
    title: "Frontend Architecture",
    icon: <Layout size={24} />,
    color: "text-cyan-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]",
    skills: [
      { name: 'React / Next.js', level: 95, barColor: 'bg-cyan-400' },
      { name: 'TypeScript', level: 88, barColor: 'bg-blue-500' },
      { name: 'Tailwind CSS', level: 98, barColor: 'bg-teal-400' },
    ]
  },
  {
    title: "Mobile & Backend",
    icon: <Smartphone size={24} />,
    color: "text-purple-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(192,132,252,0.2)]",
    skills: [
      { name: 'Flutter / Dart', level: 92, barColor: 'bg-purple-500' },
      { name: 'Node.js / Express', level: 85, barColor: 'bg-indigo-500' },
      { name: 'Database Design', level: 80, barColor: 'bg-pink-500' },
    ]
  },
  {
    title: "Design & Innovation",
    icon: <Palette size={24} />,
    color: "text-emerald-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.2)]",
    skills: [
      { name: 'UI/UX Design', level: 90, barColor: 'bg-emerald-400' },
      { name: 'Figma Mastery', level: 94, barColor: 'bg-green-500' },
      { name: 'Creative Coding', level: 82, barColor: 'bg-lime-400' },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-4 block"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Technical <span className="text-gradient">Superpowers</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/50 max-w-2xl mx-auto text-lg"
          >
            A comprehensive suite of modern technologies and creative tools 
            I use to bring visionary ideas to life.
          </motion.p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "glass p-8 rounded-[35px] transition-all duration-500 group hover:-translate-y-2",
                category.glow
              )}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className={cn(
                  "w-14 h-14 rounded-2xl glass flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6",
                  category.color
                )}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight">{category.title}</h3>
              </div>

              <div className="space-y-8">
                {category.skills.map((skill, sIdx) => (
                  <div key={skill.name} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-medium text-white/80">{skill.name}</span>
                      <span className={cn("text-xs font-bold", category.color)}>{skill.level}%</span>
                    </div>
                    <div className="h-[6px] bg-white/5 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 + (sIdx * 0.1), ease: "easeOut" }}
                        className={cn("h-full rounded-full relative z-10", skill.barColor)}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </motion.div>
                      {/* Track Glow */}
                      <div className="absolute inset-0 bg-white/5" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                <Cpu size={40} className={category.color} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Feature Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 glass py-6 px-10 rounded-full flex flex-wrap justify-center gap-x-12 gap-y-4 items-center border-white/5"
        >
          <div className="flex items-center gap-2 text-white/40 text-sm">
            <Terminal size={16} className="text-primary" />
            <span>Clean Code Architecture</span>
          </div>
          <div className="flex items-center gap-2 text-white/40 text-sm">
            <Database size={16} className="text-accent" />
            <span>Scalable Infrastructure</span>
          </div>
          <div className="flex items-center gap-2 text-white/40 text-sm">
            <Globe size={16} className="text-emerald-400" />
            <span>Global Performance Standards</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const services = [
  {
    title: 'Flutter Development',
    desc: 'High-performance, native-quality mobile apps for iOS and Android from a single codebase.',
    icon: <SmartphoneIcon className="text-cyan-400" />,
    accent: "from-cyan-500/20 to-blue-500/20",
    border: "group-hover:border-cyan-500/50",
    glow: "group-hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]"
  },
  {
    title: 'Web Engineering',
    desc: 'Scalable, responsive, and interactive web experiences using modern frameworks like Next.js.',
    icon: <Monitor className="text-purple-400" />,
    accent: "from-purple-500/20 to-indigo-500/20",
    border: "group-hover:border-purple-500/50",
    glow: "group-hover:shadow-[0_0_40px_rgba(192,132,252,0.15)]"
  },
  {
    title: 'Spiritual Mentorship',
    desc: 'Applying the discipline and wisdom of a Hafizi Quran to professional and personal growth.',
    icon: <BookOpen className="text-emerald-400" />,
    accent: "from-emerald-500/20 to-teal-500/20",
    border: "group-hover:border-emerald-500/50",
    glow: "group-hover:shadow-[0_0_40px_rgba(52,211,153,0.15)]"
  },
  {
    title: 'Coding Instruction',
    desc: 'Structured mentorship and curriculum design to empower the next generation of developers.',
    icon: <GraduationCap className="text-orange-400" />,
    accent: "from-orange-500/20 to-red-500/20",
    border: "group-hover:border-orange-500/50",
    glow: "group-hover:shadow-[0_0_40px_rgba(251,146,60,0.15)]"
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-4 block"
          >
            Solutions
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Premium <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/50 max-w-2xl mx-auto text-lg"
          >
            Tailored digital solutions designed to scale your business and 
            elevate your brand presence.
          </motion.p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "glass p-10 rounded-[25px] transition-all duration-500 group relative overflow-hidden flex flex-col h-full",
                service.border,
                service.glow
              )}
            >
              {/* Background Gradient Accent */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                service.accent
              )} />

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-white/50 text-sm leading-relaxed mb-10 flex-grow group-hover:text-white/70 transition-colors">
                  {service.desc}
                </p>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-sm font-bold text-primary group-hover:text-white transition-colors"
                >
                  Learn More 
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const projects = [
  { id: 1, title: 'E-Commerce Platform', category: 'Web App', img: 'https://picsum.photos/seed/shop/800/600' },
  { id: 2, title: 'Fitness Tracker', category: 'Mobile App', img: 'https://picsum.photos/seed/fit/800/600' },
  { id: 3, title: 'Finance Dashboard', category: 'UI/UX', img: 'https://picsum.photos/seed/bank/800/600' },
  { id: 4, title: 'Social Network', category: 'Web App', img: 'https://picsum.photos/seed/social/800/600' },
  { id: 5, title: 'Weather Station', category: 'IoT', img: 'https://picsum.photos/seed/weather/800/600' },
  { id: 6, title: 'Learning Portal', category: 'EdTech', img: 'https://picsum.photos/seed/learn/800/600' },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Portfolio Gallery</h2>
          <p className="text-white/50">A showcase of my recent digital creations.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-video rounded-3xl overflow-hidden glass"
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
            <p className="text-white/60 mb-10 leading-relaxed">
              Have a project in mind or just want to say hi? Feel free to reach out. 
              I'm always open to discussing new ideas and opportunities.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: <Mail className="text-primary" />, label: 'Email', value: 'hello@nexus.dev' },
                { icon: <Linkedin className="text-primary" />, label: 'LinkedIn', value: 'linkedin.com/in/nexus' },
                { icon: <Twitter className="text-primary" />, label: 'Twitter', value: '@nexus_dev' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase">{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-[40px]"
          >
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-white/40 uppercase tracking-widest ml-1">Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-hidden focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-white/40 uppercase tracking-widest ml-1">Email</label>
                  <input
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-hidden focus:border-primary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-white/40 uppercase tracking-widest ml-1">Subject</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-hidden focus:border-primary transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-white/40 uppercase tracking-widest ml-1">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-hidden focus:border-primary transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient rounded-2xl font-bold text-dark glow"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-2xl font-bold tracking-tighter">
          <span className="text-gradient uppercase">Haris Developer</span>
        </div>
        
        <p className="text-white/40 text-sm">
          © {new Date().getFullYear()} Haris Developer. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6">
          {[Github, Linkedin, Twitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="text-white/40 hover:text-primary transition-colors hover:scale-110 transition-transform"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
