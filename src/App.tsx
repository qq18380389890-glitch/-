import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { MoveRight, ArrowUpRight, Github, Mail, Linkedin, Globe, Command, Layers, PenTool, Sun, Moon } from "lucide-react";
import { PROJECTS } from "./data";

const SPRING_TRANSITION = { type: "spring", damping: 30, stiffness: 200 };

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === "dark" ? "light" : "dark");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen relative font-sans">
      {/* Scroll Progress */}
      <motion.div 
        style={{ width: progressWidth }}
        className="fixed top-0 left-0 h-[3px] bg-brand-blue z-[100] origin-left"
      />

      {/* Dynamic Background */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" 
        style={{ opacity: theme === "dark" ? 0.04 : 0.02 }}
      />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-12 flex justify-between items-center glass-panel border-b border-[var(--border-color)]">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={SPRING_TRANSITION}
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-8 h-8 bg-brand-blue rounded-sm" />
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-widest leading-none text-[var(--text-primary)]">YIN YUHANG</span>
            <span className="text-caption text-[var(--text-primary)]">Os Architect</span>
          </div>
        </motion.div>
        
        <div className="flex gap-4 md:gap-8 items-center">
          <div className="hidden md:flex gap-8">
            {["WORK", "ABOUT", "CONTACT"].map((item, idx) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_TRANSITION, delay: idx * 0.1 }}
                className="text-[10px] font-mono tracking-widest text-[var(--text-primary)] hover:text-brand-blue transition-colors py-1 opacity-70 hover:opacity-100"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="h-4 w-px bg-[var(--border-color)] hidden md:block" />

          <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={SPRING_TRANSITION}
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer text-[var(--text-primary)] hover:bg-[var(--accent-hover)] transition-colors"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.button>
        </div>
      </nav>

      <main className="relative z-10 font-sans">
        {/* HERO SECTION */}
        <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24">
          <div className="max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_TRANSITION, duration: 1.2 }}
            >
              <h1 className="hero-text mb-16">
                潜心交互<br/>
                <span className="opacity-10 italic font-serif font-light text-[8vw] text-[var(--text-primary)]">Os Architect.</span>
              </h1>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-16 border-t border-[var(--border-color)]">
              <div className="md:col-span-9">
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 1.5 }}
                  className="text-2xl md:text-4xl font-medium tracking-tight opacity-40 leading-[1.2] max-w-5xl text-[var(--text-primary)]"
                >
                  深耕 <span className="text-[var(--text-primary)] font-semibold">B端复杂系统</span> 与 <span className="text-[var(--text-primary)] font-semibold">AIGC</span> 赛道。<br/>
                  致力于将极致的复杂性，重构为直觉般的操控体验。
                </motion.p>
              </div>
              <div className="md:col-span-3 flex md:justify-end items-end pb-2">
                <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 1 }}
                   className="text-caption"
                >
                   Selected Portfolio 2026
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="section-padding relative overflow-hidden">
          <div className="max-w-7xl mx-auto border-t border-[var(--border-color)] pt-32">
            <motion.div 
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={SPRING_TRANSITION}
               className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center"
            >
              <div className="lg:col-span-5 relative group">
                <div className="apple-card aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 relative z-10 rounded-3xl">
                  <img 
                    src="https://images.unsplash.com/photo-1519085186578-a05a234b7d75?auto=format&fit=crop&q=80&w=1600" 
                    alt="Yin Yuhang" 
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-all duration-[2s] scale-110 group-hover:scale-100" 
                  />
                  <div className="absolute inset-0 bg-brand-blue/10 mix-blend-overlay" />
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-[var(--border-color)] -z-10 group-hover:-bottom-12 group-hover:-right-12 transition-all duration-700 rounded-full" />
              </div>

              <div className="lg:col-span-7 space-y-16">
                <div className="space-y-8">
                  <span className="text-caption text-brand-blue">Designer Archive</span>
                  <h2 className="section-title">
                    阴宇航<br/><span className="italic opacity-20 font-serif font-light text-4xl md:text-5xl text-[var(--text-primary)]">Senior Product Designer</span>
                  </h2>
                  <div className="space-y-8 text-xl font-medium opacity-50 leading-snug max-w-2xl text-[var(--text-primary)]">
                    <p>9年全链路设计实践。我深信设计的本质是“翻译”——将繁杂的技术逻辑，转化为优雅的、可被直觉认知的交互语言。</p>
                    <p className="text-lg opacity-60">毕业于南开大学。专注于 SaaS 及 AIGC 工具类产品的系统架构设计，致力于构建下一代人机协作范式。</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-12 py-12 border-y border-[var(--border-color)]">
                  {[
                    { label: "实战经验", value: "9Years+ Design" },
                    { label: "核心领域", value: "Complex SaaS / AI" },
                    { label: "坐标成都", value: "支持全球协作" }
                  ].map((item, i) => (
                    <div key={i} className="space-y-3">
                      <span className="text-caption">{item.label}</span>
                      <span className="text-sm font-semibold opacity-90">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="section-padding bg-[var(--card-bg)] border-y border-[var(--border-color)] relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={SPRING_TRANSITION}
            >
              <span className="text-caption text-brand-blue mb-8 block">Methodology</span>
              <h2 className="section-title">
                简约而不简单，<br/><span className="opacity-20 italic font-serif">逻辑自有张力。</span>
              </h2>
            </motion.div>
            <div className="space-y-12">
              <p className="text-2xl font-light opacity-30 italic font-serif leading-relaxed">
                “在 B 端场景下，设计即是‘翻译’。我致力于将晦涩的底层逻辑，翻译为优雅且直觉的交互界面。”
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {[
                  { title: "物理降维", desc: "抽象复杂层级为直观视觉模型" },
                  { title: "认知对齐", desc: "抹平用户预期与机器理解的沟壑" }
                ].map((item, i) => (
                  <div key={i} className="group border-l border-[var(--border-color)] pl-8 hover:border-brand-blue transition-colors duration-500">
                    <h3 className="text-lg font-semibold mb-3 group-hover:text-brand-blue transition-colors">{item.title}</h3>
                    <p className="text-sm opacity-30 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WORK SECTION */}
        <section id="work" className="section-padding">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between mb-32 border-b border-[var(--border-color)] pb-16">
            <div className="space-y-4">
              <span className="text-caption text-brand-blue">Selected Works</span>
              <h2 className="section-title mb-0">精选案例项目</h2>
            </div>
            <div className="text-caption opacity-20 text-[var(--text-primary)]">Portfolio Archive / 01—03</div>
          </div>

          <div className="space-y-64">
            {PROJECTS.map((project, idx) => (
              <ProjectBlock key={project.id} project={project} index={idx} theme={theme} />
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer id="contact" className="section-padding border-t border-[var(--border-color)]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 border-b border-[var(--border-color)] pb-20">
            <div className="space-y-6">
              <h3 className="text-6xl md:text-8xl font-serif tracking-tighter leading-none text-[var(--text-primary)]">
                保持联络<span className="text-brand-blue">.</span>
              </h3>
              <p className="text-caption text-[var(--text-primary)]">Open for opportunities</p>
            </div>
            
            <div className="grid grid-cols-1 gap-8 w-full md:w-auto">
              {[
                { label: "Email", value: "yinyuhang@design.com" },
                { label: "LinkedIn", value: "Yuhang Yin" },
                { label: "Resume", value: "Get PDF Port" }
              ].map((link, i) => (
                <a key={i} href="#" className="flex justify-between md:gap-24 items-baseline group py-2 border-b border-[var(--border-color)] hover:border-brand-blue transition-colors text-[var(--text-primary)]">
                  <span className="text-caption text-[var(--text-primary)]">{link.label}</span>
                  <span className="text-lg md:text-2xl font-light text-[var(--text-primary)]">{link.value}</span>
                </a>
              ))}
            </div>
          </div>
          
          <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-caption text-[var(--text-primary)] opacity-50">
            <p>© 2026 Yin Yuhang / Portfolio Design</p>
            <div className="flex gap-8">
              <span>Minimal</span>
              <span>Intelligent</span>
              <span>Crafted</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={SPRING_TRANSITION}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 glass-panel rounded-full flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all shadow-2xl"
      >
        <Mail className="w-5 h-5" />
      </motion.button>
    </div>
  );
}

interface ProjectBlockProps {
  project: any;
  index: number;
  theme: "dark" | "light";
  key?: string | number;
}

function ProjectBlock({ project, index, theme }: ProjectBlockProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  
  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={SPRING_TRANSITION}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="space-y-12">
        {/* Media Side - Large Scale Focus */}
        <div className="apple-card overflow-hidden relative aspect-[16/9] md:aspect-[21/9] rounded-3xl">
          <motion.img 
            src={project.image}
            alt={project.title}
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ ...SPRING_TRANSITION, duration: 1.5 }}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Floating metadata */}
          <div className="absolute top-8 left-8 flex gap-3">
             <span className="glass-panel px-4 py-1.5 text-caption rounded-full">{project.category}</span>
          </div>

          {/* Scrim Content Area - Integrated with card bottom */}
          <motion.div 
            animate={{ 
              y: isHovered ? 0 : 0,
              opacity: 1
            }}
            transition={SPRING_TRANSITION}
            className="absolute bottom-0 left-0 w-full apple-scrim p-6 md:p-10 flex justify-between items-end border-t border-[var(--border-color)]"
          >
             <div className="max-w-[70%]">
               <p className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.25em] opacity-40 text-[var(--text-primary)] mb-2 md:mb-3">
                 Case Study / 2026
               </p>
               <h3 className="text-2xl md:text-4xl font-semibold tracking-tight leading-tight text-[var(--text-primary)]">
                 {project.title}
               </h3>
             </div>
            
            <motion.div 
              animate={{ 
                rotate: isHovered ? 45 : 0,
                scale: isHovered ? 1.05 : 1
              }}
              transition={SPRING_TRANSITION}
              className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center shrink-0 cursor-pointer shadow-xl transition-all duration-500 ${
                theme === "dark" ? "bg-white text-black" : "bg-black text-white"
              }`}
            >
              <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6" />
            </motion.div>
          </motion.div>
        </div>

        {/* Info Side - Minimal & Crisp */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
           <div className="lg:col-span-5">
              <p className="text-2xl font-medium opacity-40 leading-snug text-[var(--text-primary)]">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                 {project.tags.map((tag: string) => (
                   <span key={tag} className="text-caption uppercase">#{tag}</span>
                 ))}
              </div>
           </div>
           
           <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-16 md:pl-16 border-l border-[var(--border-color)]">
              <div>
                <span className="text-caption text-brand-blue block mb-8">Highlights</span>
                <ul className="space-y-6">
                  {project.details.highlights.map((h: string, i: number) => (
                    <li key={i} className="text-base font-medium opacity-40 group-hover:opacity-100 transition-colors flex items-start gap-4 transition-opacity text-[var(--text-primary)]">
                      <div className="w-1.5 h-1.5 bg-brand-blue/60 rounded-full mt-2 shrink-0" />
                      <span className="leading-tight">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                 <span className="text-caption block mb-8">Role</span>
                 <p className="text-lg font-semibold opacity-90 mb-4 text-[var(--text-primary)]">{project.details.role}</p>
                 <div className="h-px bg-[var(--border-color)] w-full" />
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
