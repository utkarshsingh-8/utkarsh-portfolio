/* Utkarsh_Singh_Portfolio.jsx (patched with dark variants) */
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, useReducedMotion, useInView, AnimatePresence } from 'framer-motion';
import { SiGithub, SiLinkedin, SiPython, SiPytorch, SiHuggingface, SiFastapi, SiDocker, SiVercel } from 'react-icons/si';
import ThemeToggle from './ThemeToggle';
import ChatButton from './ChatButton';
import Avatar from './Avatar';
import BotAvatar from './BotAvatar';

const Hero3D = lazy(() => import('./Hero3D'));
const ChatPanel = lazy(() => import('./ChatPanel'));

function useMatchMedia(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const m = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    m.addEventListener('change', handler);
    return () => m.removeEventListener('change', handler);
  }, [query]);
  return matches;
}


const RESUME_URL = '/Utkarsh_Singh.pdf';

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [chatOpened, setChatOpened] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDesktop = useMatchMedia('(min-width: 768px)');
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOpen = () => {
      setChatOpened(true);
      setIsChatOpen(true);
    };
    window.addEventListener('open-chat', onOpen);
    return () => window.removeEventListener('open-chat', onOpen);
  }, []);

  useEffect(() => {
    if (isDesktop && mobileMenuOpen) setMobileMenuOpen(false);
  }, [isDesktop, mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handler = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-800 dark:from-gray-900 dark:to-black dark:text-gray-100 antialiased transition-colors duration-300">
      <header className={`sticky top-0 z-30 transition-colors duration-300 ${scrolled ? 'bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border-b border-gray-200/60 dark:border-white/5' : ''}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 ring-brand-400 shadow-lg shadow-brand-500/30 flex-shrink-0">
              <Avatar className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-semibold tracking-tight truncate">Utkarsh Singh</h1>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                <span className="hidden sm:inline">AI Engineer · Cellogen Therapeutics</span>
                <span className="sm:hidden">AI Engineer</span>
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-4">
            <a href="#about" className="text-sm hover:text-brand-500 dark:hover:text-brand-300 transition-colors">About</a>
            <a href="#projects" className="text-sm hover:text-brand-500 dark:hover:text-brand-300 transition-colors">Projects</a>
            <a href="#experience" className="text-sm hover:text-brand-500 dark:hover:text-brand-300 transition-colors">Experience</a>
            <a href="#skills" className="text-sm hover:text-brand-500 dark:hover:text-brand-300 transition-colors">Skills</a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="text-sm hover:text-brand-500 dark:hover:text-brand-300 transition-colors">Resume</a>
            <a href="#contact" className="ml-4 inline-flex items-center gap-2 px-4 py-2 bg-brand-gradient text-white rounded-lg shadow-md shadow-brand-500/30 hover:shadow-brand-glow-sm text-sm transition-all">Contact</a>
            <ThemeToggle />
          </nav>

          <div className="flex md:hidden items-center gap-2 flex-shrink-0">
            <ThemeToggle />
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg ring-1 ring-gray-300 dark:ring-gray-700 hover:ring-brand-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {mobileMenuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMobileMenuOpen(false)}
                className="md:hidden fixed inset-0 top-[68px] z-20 bg-black/30 backdrop-blur-sm"
                aria-hidden="true"
              />
              <motion.nav
                initial={reduce ? { opacity: 0 } : { y: -12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { y: -12, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                className="md:hidden absolute left-3 right-3 top-full mt-2 z-30 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-2xl shadow-2xl shadow-brand-500/10 p-2"
                aria-label="Mobile navigation"
              >
                {[
                  { href: '#about', label: 'About' },
                  { href: '#projects', label: 'Projects' },
                  { href: '#experience', label: 'Experience' },
                  { href: '#skills', label: 'Skills' },
                  { href: RESUME_URL, label: 'Resume', external: true },
                  { href: '#contact', label: 'Contact' },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-lg hover:bg-brand-500/10 hover:text-brand-500 dark:hover:text-brand-300 transition-colors text-base font-medium dark:text-gray-100"
                  >
                    {item.label}
                  </a>
                ))}
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </header>

      <main>

      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Aurora */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 dark:mix-blend-screen">
            <div className="aurora-blob-1 absolute top-[8%] left-[12%] w-[600px] h-[600px] rounded-full bg-violet-500/15 dark:bg-violet-500/25 blur-[120px]" />
            <div className="aurora-blob-2 absolute top-[18%] right-[8%] w-[600px] h-[600px] rounded-full bg-indigo-500/12 dark:bg-indigo-500/22 blur-[120px]" />
            <div className="aurora-blob-3 absolute bottom-[10%] left-[28%] w-[600px] h-[600px] rounded-full bg-fuchsia-500/8 dark:bg-fuchsia-500/15 blur-[120px]" />
            <div className="aurora-blob-4 absolute bottom-[18%] right-[18%] w-[500px] h-[500px] rounded-full bg-violet-400/10 dark:bg-violet-400/20 blur-[100px]" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center px-4 sm:px-6 py-10 sm:py-16 md:py-24">
          <div>
            <motion.div
              initial={reduce ? false : { y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-widest mb-4 px-3 py-1.5 rounded-full bg-brand-gradient-soft border border-brand-500/30 text-brand-700 dark:text-brand-300"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500 shadow-[0_0_8px_#8b5cf6]" aria-hidden="true" />
              AI/ML ENGINEER · LUCKNOW
            </motion.div>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              {["Building", "production", "GenAI", "systems."].map((word, i) => (
                <motion.span
                  key={i}
                  initial={reduce ? false : { y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: reduce ? 0 : 0.25 + i * 0.08, duration: 0.45, ease: "easeOut" }}
                  className={`inline-block mr-2 sm:mr-3 ${word === "GenAI" ? "gradient-text" : ""}`}
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <motion.p
              initial={reduce ? false : { y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.7, duration: 0.45 }}
              className="mt-5 sm:mt-6 text-base sm:text-lg text-gray-600 max-w-xl dark:text-gray-300 leading-relaxed"
            >
              AI/ML Engineer at Cellogen Therapeutics, specializing in production GenAI — multi-portal RAG, LoRA-fine-tuned biomedical LLMs, multi-LLM routing, and GPU-served inference.
            </motion.p>

            <motion.div
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.85, type: "spring", stiffness: 220, damping: 18 }}
              className="mt-7 sm:mt-8 flex flex-wrap gap-2 sm:gap-3"
            >
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-chat'))}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg bg-brand-gradient text-white hover:shadow-brand-glow text-sm font-medium shadow-md shadow-brand-500/30 transition-all"
              >
                Ask my AI →
              </button>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg ring-1 ring-gray-300 hover:ring-brand-400 hover:text-brand-500 dark:hover:text-brand-300 hover:bg-brand-500/10 text-sm font-medium dark:ring-gray-700 dark:text-gray-200 transition-colors"
              >
                View resume
              </a>

              <a
                href="https://github.com/utkarshsingh-8"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub — @utkarshsingh-8"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg ring-1 ring-gray-300 hover:ring-brand-400 hover:text-brand-500 dark:hover:text-brand-300 hover:bg-brand-500/10 dark:ring-gray-700 dark:text-gray-200 transition-colors"
              >
                <SiGithub className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/utkarsh-singh80"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn — utkarsh-singh80"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg ring-1 ring-gray-300 hover:ring-brand-400 hover:text-brand-500 dark:hover:text-brand-300 hover:bg-brand-500/10 dark:ring-gray-700 dark:text-gray-200 transition-colors"
              >
                <SiLinkedin className="w-5 h-5" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial={reduce ? false : { y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 1.0, duration: 0.5 }}
              className="mt-7 sm:mt-9"
            >
              <div className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 mb-3">
                TECH STACK
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {[
                  { Icon: SiPython, label: 'Python', color: '#3776AB' },
                  { Icon: SiPytorch, label: 'PyTorch', color: '#EE4C2C' },
                  { Icon: SiHuggingface, label: 'Hugging Face', color: '#FFD21E' },
                  { Icon: SiFastapi, label: 'FastAPI', color: '#009688' },
                  { Icon: SiDocker, label: 'Docker', color: '#2496ED' },
                  { Icon: SiVercel, label: 'Vercel', color: '#000000' },
                ].map(({ Icon, label, color }) => (
                  <span
                    key={label}
                    title={label}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/60 dark:bg-zinc-900/40 border border-gray-200/60 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:scale-110 hover:border-brand-400/60 transition-all"
                  >
                    <Icon className="w-5 h-5" style={{ color }} aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                  </span>
                ))}
              </div>
            </motion.div>

          </div>

          <div className="relative">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="absolute -right-12 top-8 w-72 h-72 rounded-full opacity-40 blur-3xl bg-brand-gradient hidden md:block"
            />

            {isDesktop ? (
              <motion.div
                initial={reduce ? false : { scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: reduce ? 0 : 1.0, duration: 0.6, ease: "easeOut" }}
                className="relative w-full aspect-square max-h-[480px]"
              >
                <Suspense fallback={<TerminalPreview />}>
                  <Hero3D />
                </Suspense>
              </motion.div>
            ) : (
              <TerminalPreview />
            )}

            {isDesktop && (
              <>
                <FloatingMetricCard
                  label="RAG Pipeline"
                  title="3-stage evidence pipeline"
                  detail="FAISS · MedCPT · BioMistral-7B"
                  iconPath="M4 7v10c0 2 4 3 8 3s8-1 8-3V7M4 7c0 2 4 3 8 3s8-1 8-3M4 7c0-2 4-3 8-3s8 1 8 3M4 12c0 2 4 3 8 3s8-1 8-3"
                  position="absolute hidden md:flex top-4 -right-2 lg:-right-8"
                  delay={1.2}
                  reduce={reduce}
                />
                <FloatingMetricCard
                  label="LoRA Fine-tune"
                  title="BioMistral-7B on CAR-T"
                  detail="~25% domain-accuracy gain"
                  iconPath="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M7 7h10v10H7z M10 10h4v4h-4z"
                  position="absolute hidden md:flex top-1/2 -translate-y-1/2 -left-4 lg:-left-12"
                  delay={1.45}
                  reduce={reduce}
                />
                <FloatingMetricCard
                  label="API Latency"
                  title="PostGIS + Redis GEO"
                  detail="420ms → 180ms"
                  iconPath="M13 10V3L4 14h7v7l9-11h-7z"
                  position="absolute hidden md:flex bottom-2 -right-2 lg:-right-8"
                  delay={1.7}
                  reduce={reduce}
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest mb-3 px-3 py-1 rounded-full bg-brand-gradient-soft border border-brand-500/30 text-brand-700 dark:text-brand-300">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
            ABOUT ME
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          <motion.div
            initial={reduce ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">
              Production <span className="gradient-text">AI systems</span><br />
              from research to ship.
            </h3>

            <p className="mt-5 text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              AI/ML Engineer at Cellogen Therapeutics building production medical AI — a multi-portal RAG platform for CAR-T cell therapy with a 3-stage biomedical evidence pipeline over MedCPT embeddings, LoRA-fine-tuned BioMistral-7B, and a multi-model fallback chain serving 100+ users.
            </p>

            <p className="mt-4 text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              1+ year of production backend before that — SmoochBox food-delivery at MindNerves, event-discovery platform at North Shore Technologies. Comfortable across Python, PyTorch, FastAPI, AWS, and the modern LLM application stack.
            </p>

            <div className="mt-6 sm:mt-7 grid grid-cols-3 gap-2 sm:gap-3 max-w-md">
              {[
                { title: "Backend", value: "1+ yr" },
                { title: "Roles", value: "3 shipped" },
                { title: "Systems", value: "5+ built" }
              ].map((s) => (
                <Stat key={s.title} title={s.title} value={s.value} />
              ))}
            </div>

            <a
              href="#projects"
              className="mt-7 sm:mt-8 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg ring-1 ring-gray-300 hover:ring-brand-400 hover:text-brand-500 dark:hover:text-brand-300 hover:bg-brand-500/10 text-sm font-medium dark:ring-gray-700 dark:text-gray-200 transition-colors"
            >
              See my work →
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? false : { scale: 0.92, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 -m-8 rounded-[2rem] bg-brand-gradient opacity-40 blur-3xl" aria-hidden="true" />
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-3xl overflow-hidden ring-2 ring-brand-500/40 shadow-2xl shadow-brand-500/40 bg-gradient-to-br from-indigo-950 to-violet-950">
                <BotAvatar className="w-full h-full" title="AI Engineer Bot" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <div className="rounded-xl bg-zinc-900 dark:bg-black/60 border border-zinc-800 dark:border-white/10 shadow-2xl shadow-brand-500/10 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-800 dark:border-white/10 bg-zinc-950/60">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-zinc-400">lora_finetune.py</span>
              </div>
              <pre className="px-4 py-4 text-xs font-mono leading-relaxed overflow-x-auto">
                <code className="text-zinc-200">
                  <span className="text-zinc-500"># LoRA fine-tune on CAR-T corpus</span>
                  {'\n'}
                  <span className="text-violet-400">from</span>{' '}
                  <span className="text-sky-300">peft</span>{' '}
                  <span className="text-violet-400">import</span>{' '}
                  <span className="text-sky-300">LoraConfig, get_peft_model</span>
                  {'\n'}
                  <span className="text-violet-400">from</span>{' '}
                  <span className="text-sky-300">transformers</span>{' '}
                  <span className="text-violet-400">import</span>{' '}
                  <span className="text-sky-300">AutoModelForCausalLM</span>
                  {'\n\n'}
                  <span className="text-sky-300">model</span>{' = '}
                  <span className="text-sky-300">AutoModelForCausalLM</span>
                  {'.from_pretrained('}
                  {'\n    '}
                  <span className="text-amber-300">"BioMistral/BioMistral-7B"</span>{','}
                  {'\n    '}
                  <span className="text-sky-300">torch_dtype</span>
                  {'='}
                  <span className="text-sky-300">torch</span>{'.bfloat16,'}
                  {'\n)'}
                  {'\n\n'}
                  <span className="text-sky-300">config</span>{' = '}
                  <span className="text-sky-300">LoraConfig</span>
                  {'('}
                  {'\n    '}
                  <span className="text-sky-300">r</span>{'='}
                  <span className="text-rose-300">16</span>
                  {', '}
                  <span className="text-sky-300">lora_alpha</span>{'='}
                  <span className="text-rose-300">32</span>{','}
                  {'\n    '}
                  <span className="text-sky-300">target_modules</span>
                  {'=['}
                  <span className="text-amber-300">"q_proj"</span>{', '}
                  <span className="text-amber-300">"v_proj"</span>{'],'}
                  {'\n    '}
                  <span className="text-sky-300">lora_dropout</span>{'='}
                  <span className="text-rose-300">0.05</span>{','}
                  {'\n)'}
                  {'\n'}
                  <span className="text-sky-300">model</span>{' = '}
                  <span className="text-sky-300">get_peft_model</span>{'(model, config)'}
                  {'\n\n'}
                  <span className="text-zinc-500"># eval_loss: 1.026 </span>
                  <span className="text-emerald-400">→</span>
                  <span className="text-zinc-500"> 1.014</span>
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Currently Shipping */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <h3 className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 mb-5 sm:mb-6">
          CURRENTLY SHIPPING
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <ShippingCard
            label="AT CELLOGEN"
            title="CAR-T AI Agent Platform"
            desc="Multi-portal medical AI · RAG · LoRA fine-tuning · BioMistral 7B"
          />
          <ShippingCard
            label="OPEN SOURCE"
            title="Hybrid RAG Service"
            desc="Production RAG with hybrid retrieval and Ragas evals · Python · FastAPI · Pinecone · LangChain"
            href="https://github.com/utkarshsingh-8"
          />
          <ShippingCard
            label="LEARNING"
            title="Multi-agent systems with LangGraph"
            desc="In progress"
          />
          <ShippingCard
            label="WRITING"
            title="First technical post"
            desc="How I built a production hybrid RAG service in a weekend"
          />
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest mb-3 px-3 py-1 rounded-full bg-brand-gradient-soft border border-brand-500/30 text-brand-700 dark:text-brand-300">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
            FEATURED PROJECTS
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold dark:text-gray-100">
            Case studies built end-to-end
          </h3>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <ProjectCard
            title="CAR-T AI Agent Platform"
            tagline="Multi-portal medical AI for CAR-T cell therapy"
            badge="PRODUCTION"
            accent="from-purple-600 via-fuchsia-500 to-rose-500"
            iconPath="M12 2a3 3 0 0 0-3 3v1a3 3 0 0 0-3 3a3 3 0 0 0-1 5.83a3 3 0 0 0 1 5.32V21a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM12 2a3 3 0 0 1 3 3v1a3 3 0 0 1 3 3a3 3 0 0 1 1 5.83a3 3 0 0 1-1 5.32V21a3 3 0 0 1-6 0"
            pipeline={['FAISS', 'BioMistral 7B', 'Groq']}
            challenge="Clinical-grade reliability for medical Q&A; graceful LLM degradation under rate limits; role-isolated retrieval (Patient vs Researcher vs Clinician)."
            approach={[
              "3-layer hybrid RAG: FAISS retrieval over MedCPT biomedical embeddings → BioMistral 7B as a domain-specific fact extractor → 6-model Groq fallback chain for graceful degradation",
              "Three role-isolated portals (Patient, Researcher, Clinician) with separate FAISS indices; Clinician portal grounded in 6 NCCN guideline PDFs",
              "Fine-tuned BioMistral 7B with LoRA on a curated CAR-T corpus (PubMedQA, MedQA-USMLE, iCliniq + 41 synthetic Q&A pairs); eval_loss 1.026 → 1.014 via custom Trainer loop after diagnosing TRL/SFTTrainer incompatibilities, on RTX PRO 6000 Blackwell (98GB VRAM)",
              "Built AutoResearch — autonomous hyperparameter-optimization agent that proposes, runs, and evaluates LoRA experiments end-to-end with retry-aware JSON parsing and timeout handling"
            ]}
            stack={["Python", "PyTorch", "Transformers", "PEFT", "FAISS", "MedCPT", "BioMistral 7B", "LangChain", "Groq", "FastAPI", "Flask", "Redis", "CUDA"]}
            note="Production work — code not public, architecture details available on request."
          />

          <ProjectCard
            title="RAG Evaluation & Observability Service"
            tagline="End-to-end RAG over a biomedical corpus with CI evals and tracing"
            badge="OPEN SOURCE"
            accent="from-indigo-600 via-violet-500 to-blue-500"
            iconPath="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3 M21 5c0 1.66-4 3-9 3s-9-1.34-9-3 M3 5c0-1.66 4-3 9-3s9 1.34 9 3v14c0 1.66-4 3-9 3s-9-1.34-9-3z"
            pipeline={['BM25', 'Dense', 'Reranker']}
            challenge="Most open-source RAG demos lack evals, caching, and observability — built one that ships."
            approach={[
              "End-to-end RAG over a public biomedical corpus with hybrid retrieval (BM25 + dense + reranker)",
              "Streaming FastAPI endpoint with source-citation attribution",
              "Ragas evaluation harness wired into CI — faithfulness, context precision, and answer relevance tracked on every commit",
              "LangSmith tracing plus a Redis semantic cache for repeat-query acceleration",
              "Containerized with Docker"
            ]}
            stack={["Python", "FastAPI", "FAISS", "BM25", "Ragas", "LangSmith", "Redis", "Docker"]}
            link="https://github.com/utkarshsingh-8"
          />

          <ProjectCard
            title="Scalable E-commerce Microservices"
            tagline="4-service event-driven backend with at-least-once delivery"
            accent="from-violet-700 via-purple-500 to-pink-500"
            iconPath="M4 6h6v6H4z M14 6h6v6h-6z M4 16h6v4H4z M14 16h6v4h-6z M10 9h4 M10 18h4 M7 12v4 M17 12v4"
            pipeline={['Product', 'RabbitMQ', 'Order']}
            challenge="Coordinate Product, Order, Cart, Payment without tight coupling."
            approach={[
              "4 independent services over RabbitMQ with dead-letter queues",
              "Sub-100ms p95 read paths via Postgres connection pooling and Redis read-through caching",
              "JWT-based RBAC across services"
            ]}
            stack={["Node.js", "Express", "PostgreSQL", "RabbitMQ", "Redis", "Docker", "AWS ECS"]}
            link="https://github.com/utkarshsingh-8"
          />
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-white/80 py-10 sm:py-12 md:py-16 dark:bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest mb-3 px-3 py-1 rounded-full bg-brand-gradient-soft border border-brand-500/30 text-brand-700 dark:text-brand-300">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              EXPERIENCE
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold dark:text-gray-100">
              Where I've shipped
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            <ExperienceCard
              index={0}
              period="Mar 2026 – Present"
              role="AI Engineer"
              company="Cellogen Therapeutics"
              location="Noida, India"
              current
              bullets={[
                "Architected a production multi-portal medical-AI platform for CAR-T cell therapy — role-specific Patient, Clinician, and Researcher experiences, each backed by its own RAG pipeline, FAISS index, and fine-tuned weights; 100+ active users.",
                "Designed a 3-stage biomedical evidence pipeline (FAISS + MedCPT retrieval → LoRA-fine-tuned BioMistral-7B → LLM synthesis) with Llama-3.1-8B intent routing and a 5-model fallback chain — ~35% fewer ungrounded answers on a clinical eval set.",
                "Fine-tuned BioMistral-7B with LoRA / PEFT on ~2,000 curated biomedical examples — ~25% domain-accuracy gain over the base model on a held-out clinical QA set.",
                "Deployed 7B inference on an RTX PRO 6000 GPU via Flask with VRAM-aware quantization; shipped end-to-end with a Next.js 14 + TypeScript frontend, JWT auth, and Redis caching at ~2.5s p95.",
              ]}
            />
            <ExperienceCard
              index={1}
              period="May 2025 – Feb 2026"
              role="Career Break"
              company="Health Recovery & Self-Directed AI/ML Upskilling"
              location="Remote"
              bullets={[
                "Planned break for health recovery while deepening hands-on skills in LLM fine-tuning, retrieval-augmented generation, and model evaluation through self-directed study.",
              ]}
            />
            <ExperienceCard
              index={2}
              period="Jan 2025 – May 2025"
              role="Software Engineer"
              company="MindNerves Technology Services"
              location="Pune, India"
              bullets={[
                "Shipped backend for SmoochBox (US food-delivery) — location-based restaurant discovery, cart, checkout, real-time order tracking; cut p95 API latency 35% via Redis read-through caching, N+1 elimination, composite Postgres indexes.",
                "Built geolocation search with PostGIS + Redis GEO — discovery query time ~420ms → ~180ms across regions.",
              ]}
            />
            <ExperienceCard
              index={3}
              period="May 2024 – Jan 2025"
              role="Consultant / Software Engineer"
              company="North Shore Technologies"
              location="Noida, India"
              bullets={[
                "Built REST services on Node.js + Express + MongoDB for a US event-discovery platform (listings, ticketing, venue management).",
                "Reduced API response time 40% via query refactoring, compound indexes, and pagination on hot endpoints.",
              ]}
            />
          </div>

          <div className="mt-10 sm:mt-12">
            <div className="text-center mb-5 sm:mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest px-3 py-1 rounded-full bg-brand-gradient-soft border border-brand-500/30 text-brand-700 dark:text-brand-300">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                EDUCATION
              </div>
            </div>
            <div className="max-w-2xl mx-auto bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-gray-200/60 dark:border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-gradient-soft border border-brand-500/30 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-500 dark:text-brand-300" aria-hidden="true">
                    <path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h4 className="text-lg font-semibold dark:text-gray-100 leading-tight">B.Tech, Information Technology</h4>
                    <span className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400">Jul 2020 – Jun 2024</span>
                  </div>
                  <div className="text-sm text-brand-600 dark:text-brand-300 font-medium mt-0.5">Babu Banarasi Das Northern India Institute of Technology</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Lucknow, India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest mb-3 px-3 py-1 rounded-full bg-brand-gradient-soft border border-brand-500/30 text-brand-700 dark:text-brand-300">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
            SKILLS & TOOLS
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold dark:text-gray-100">
            Stack I reach for
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          <SkillCard
            index={0}
            label="AI / GenAI"
            items={['RAG · hybrid retrieval · reranking', 'LoRA / PEFT fine-tuning', 'Multi-LLM orchestration', 'Prompt eng · Ragas · LangSmith']}
            iconPath="M11 3l2.5 5L19 10l-5.5 2L11 17l-2.5-5L3 10l5.5-2zM18 4l1 2l2 1l-2 1l-1 2l-1-2l-2-1l2-1zM17 17l.7 1.5l1.6.7l-1.6.7l-.7 1.5l-.7-1.5l-1.6-.7l1.6-.7z"
          />
          <SkillCard
            index={1}
            label="LLMs & APIs"
            items={['BioMistral-7B', 'Llama 3.1 / 3.3', 'GPT-4 · Claude', 'OpenAI · Anthropic · Groq']}
            iconPath="M8 5h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M19 9h3M19 15h3M2 9h3M2 15h3"
          />
          <SkillCard
            index={2}
            label="ML & Vector"
            items={['PyTorch · Transformers', 'HuggingFace · PEFT', 'Embeddings · MedCPT', 'FAISS · pgvector · Pinecone · BM25']}
            iconPath="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3M21 5c0 1.66-4 3-9 3s-9-1.34-9-3M3 5c0-1.66 4-3 9-3s9 1.34 9 3v14c0 1.66-4 3-9 3s-9-1.34-9-3z"
          />
          <SkillCard
            index={3}
            label="Backend & Data"
            items={['FastAPI · Flask · Node.js', 'REST · JWT', 'PostgreSQL · Redis · MongoDB']}
            iconPath="M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM5 17a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v.01M9 8h.01M9 18h.01"
          />
          <SkillCard
            index={4}
            label="Cloud & Languages"
            items={['AWS (EC2, S3, Lambda)', 'Docker · GitHub Actions (CI/CD)', 'CUDA', 'Python · JS / TS · SQL']}
            iconPath="M3 15a4 4 0 0 0 4 4h11a4 4 0 0 0 0-8a5 5 0 0 0-9.5-1.5A4 4 0 0 0 3 15z"
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest mb-3 px-3 py-1 rounded-full bg-brand-gradient-soft border border-brand-500/30 text-brand-700 dark:text-brand-300">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
            LET'S CONNECT
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold dark:text-gray-100">
            Open to AI Engineer roles
          </h3>
          <p className="mt-3 text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Based in Greater Noida, India — willing to relocate. Reach out for a role, collab, or to talk shop on RAG / fine-tuning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
          <motion.div
            initial={reduce ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-3"
          >
            <a
              href="mailto:utkarshsingh4345@gmail.com"
              className="group flex items-center gap-4 p-4 rounded-xl bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 hover:border-brand-400/60 hover:shadow-lg hover:shadow-brand-500/15 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-gradient-soft border border-brand-500/30 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-500 dark:text-brand-300">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono tracking-widest text-gray-500 dark:text-gray-400">EMAIL</div>
                <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors truncate">utkarshsingh4345@gmail.com</div>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10">
              <div className="w-11 h-11 rounded-xl bg-brand-gradient-soft border border-brand-500/30 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-500 dark:text-brand-300">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6a3 3 0 0 0 0-6z" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono tracking-widest text-gray-500 dark:text-gray-400">LOCATION</div>
                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Lucknow, India</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10">
              <div className="w-11 h-11 rounded-xl bg-brand-gradient-soft border border-brand-500/30 flex items-center justify-center flex-shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-pulse" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono tracking-widest text-gray-500 dark:text-gray-400">STATUS</div>
                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Open to AI/ML Engineer roles</div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href="https://github.com/utkarshsingh-8"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 hover:border-brand-400/60 hover:text-brand-500 dark:hover:text-brand-300 hover:bg-brand-500/10 transition-all"
              >
                <SiGithub className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/utkarsh-singh80"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 hover:border-brand-400/60 hover:text-brand-500 dark:hover:text-brand-300 hover:bg-brand-500/10 transition-all"
              >
                <SiLinkedin className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={reduce ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: reduce ? 0 : 0.1, duration: 0.4, ease: "easeOut" }}
            action="https://formspree.io/f/xvgvgjyd"
            method="POST"
            className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-xl p-5 sm:p-6 border border-gray-200/60 dark:border-white/10 hover:border-brand-400/40 transition-colors duration-300"
          >
            <label className="block text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 mb-1.5">
              NAME
            </label>
            <input
              name="name"
              required
              className="block w-full rounded-lg border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-zinc-950/60 text-gray-900 dark:text-gray-100 px-3 py-2.5 placeholder-gray-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 transition-all"
              placeholder="Your name"
            />

            <label className="block text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 mb-1.5 mt-4">
              EMAIL
            </label>
            <input
              name="email"
              type="email"
              required
              className="block w-full rounded-lg border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-zinc-950/60 text-gray-900 dark:text-gray-100 px-3 py-2.5 placeholder-gray-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 transition-all"
              placeholder="you@company.com"
            />

            <label className="block text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 mb-1.5 mt-4">
              MESSAGE
            </label>
            <textarea
              name="message"
              required
              className="block w-full rounded-lg border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-zinc-950/60 text-gray-900 dark:text-gray-100 px-3 py-2.5 placeholder-gray-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 transition-all resize-none"
              rows={4}
              placeholder="Tell me about the role…"
            />

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-gradient text-white font-medium shadow-md shadow-brand-500/30 hover:shadow-brand-glow text-sm transition-all"
              >
                Send message
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
              <div className="text-xs text-gray-400 dark:text-gray-500">
                Responses within 48h
              </div>
            </div>
          </motion.form>
        </div>
      </section>

      </main>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 text-center text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Utkarsh Singh
      </footer>

      {!isChatOpen && (
        <ChatButton onClick={() => { setChatOpened(true); setIsChatOpen(true); }} />
      )}
      {chatOpened && (
        <Suspense fallback={null}>
          <ChatPanel open={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

/* ---------- Small helper components ---------- */
function AnimatedNumber({ to, decimals = 1, duration = 1.0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(to * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);

  return <span ref={ref}>{val.toFixed(decimals)}</span>;
}

function Stat({ title, value }) {
  const reduce = useReducedMotion();
  const match = typeof value === 'string' && value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const renderedValue = match ? (
    <>
      <AnimatedNumber to={parseFloat(match[1])} decimals={match[1].includes('.') ? 1 : 0} />
      {match[2]}
    </>
  ) : value;

  return (
    <motion.div
      whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
      className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-xl p-2.5 sm:p-3 shadow-lg shadow-brand-500/5 hover:shadow-brand-500/25 hover:border-brand-400/60 dark:hover:border-brand-400/40 transition-[border-color,box-shadow] duration-300">
      <div className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{title}</div>
      <div className="text-sm sm:text-base md:text-lg font-semibold dark:text-gray-100 leading-snug">{renderedValue}</div>
    </motion.div>
  );
}

function FloatingMetricCard({ label, title, detail, iconPath, position, delay, reduce }) {
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: reduce ? 0 : delay, duration: 0.5, ease: 'easeOut' }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.04 }}
      className={`${position} z-10 items-start gap-3 p-3 pr-4 rounded-xl bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl shadow-brand-500/10 max-w-[220px] hover:border-brand-400/60 transition-colors`}
    >
      <div className="w-9 h-9 rounded-lg bg-brand-gradient-soft border border-brand-500/30 flex items-center justify-center flex-shrink-0">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-500 dark:text-brand-300" aria-hidden="true">
          <path d={iconPath} />
        </svg>
      </div>
      <div className="min-w-0">
        <div className="text-[10px] font-mono tracking-widest text-brand-700 dark:text-brand-300 uppercase">{label}</div>
        <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 leading-tight mt-0.5">{title}</div>
        <div className="text-xs font-mono text-gray-500 dark:text-gray-400 mt-0.5">{detail}</div>
      </div>
    </motion.div>
  );
}

function SectionTitle({ title, subtitle }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <h3 className="text-xl sm:text-2xl font-bold dark:text-gray-100">{title}</h3>
      <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">{subtitle}</p>
    </motion.div>
  );
}

function TerminalPreview() {
  return (
    <motion.div
      initial={{ y: 12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.25 }}
      className="relative bg-zinc-900 rounded-xl shadow-2xl ring-1 ring-zinc-700 overflow-hidden"
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800 border-b border-zinc-700">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
        <span className="ml-3 text-xs font-mono text-zinc-400">ask-utkarsh</span>
      </div>

      <div className="p-5 font-mono text-sm leading-relaxed">
        <div>
          <span className="text-zinc-500">$</span> <span className="text-brand-400">ask</span> <span className="text-zinc-300">"what is Utkarsh building right now?"</span>
        </div>
        <div className="mt-3 text-zinc-200">
          Building <span className="text-brand-400">CAR-T AI Agent Platform</span> — multi-portal medical AI with 3-layer hybrid RAG, LoRA fine-tuning, and an autonomous research agent.
          <span className="ml-1 inline-block w-2 h-4 bg-brand-400 animate-pulse align-middle" />
        </div>
      </div>
    </motion.div>
  );
}

function ShippingCard({ label, title, desc, href }) {
  const reduce = useReducedMotion();
  const inner = (
    <>
      <div className="text-xs font-mono tracking-widest text-brand-700 dark:text-brand-300 mb-3">{label}</div>
      <h4 className="font-semibold dark:text-gray-100">{title}</h4>
      <p className="text-sm text-gray-600 mt-2 dark:text-gray-400">{desc}</p>
    </>
  );
  const baseClass = "block bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-xl p-4 sm:p-5 hover:border-brand-400/60 dark:hover:border-brand-400/40 hover:shadow-xl hover:shadow-brand-500/15 dark:hover:shadow-brand-500/10 transition-[border-color,box-shadow,background-color] duration-300";
  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        whileHover={reduce ? undefined : { y: -4, scale: 1.02 }}
        className={baseClass}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.div
      whileHover={reduce ? undefined : { y: -2, scale: 1.01 }}
      className={baseClass}
    >
      {inner}
    </motion.div>
  );
}

function ProjectCard({ title, tagline, challenge, approach, stack, link, note, badge, accent, iconPath, pipeline }) {
  const reduce = useReducedMotion();
  const heading = link ? (
    <a href={link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-brand-500 dark:hover:text-brand-300 transition-colors">
      <span>{title}</span>
      <span className="text-brand-500 text-base">↗</span>
    </a>
  ) : (
    <span>{title}</span>
  );

  return (
    <motion.article
      initial={reduce ? false : { y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduce ? undefined : { y: -6, scale: 1.01 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-2xl border border-gray-200/60 dark:border-white/10 hover:border-brand-400/60 dark:hover:border-brand-400/40 hover:shadow-2xl hover:shadow-brand-500/20 dark:hover:shadow-brand-500/15 transition-[border-color,box-shadow,background-color] duration-300 overflow-hidden"
    >
      <div className={`relative aspect-[16/5] sm:aspect-[16/4.5] md:aspect-[16/4] bg-gradient-to-br ${accent || 'from-purple-600 to-indigo-500'} overflow-hidden`}>
        <svg className="absolute inset-0 w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <pattern id={`dots-${title.replace(/\s/g, '')}`} x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#dots-${title.replace(/\s/g, '')})`} />
        </svg>

        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="20" x2="400" y2="35" stroke="white" strokeWidth="0.5" />
          <line x1="0" y1="80" x2="400" y2="65" stroke="white" strokeWidth="0.5" />
          <line x1="60" y1="0" x2="120" y2="100" stroke="white" strokeWidth="0.4" />
          <line x1="280" y1="0" x2="340" y2="100" stroke="white" strokeWidth="0.4" />
          <circle cx="80" cy="20" r="1.5" fill="white" />
          <circle cx="340" cy="80" r="1.5" fill="white" />
          <circle cx="200" cy="15" r="1" fill="white" />
          <circle cx="200" cy="85" r="1" fill="white" />
        </svg>

        <div className="absolute left-4 sm:left-6 top-4 sm:top-5 flex items-center gap-3">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center flex-shrink-0 shadow-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={iconPath} />
            </svg>
          </div>
        </div>

        {pipeline && pipeline.length > 0 && (
          <div className="absolute left-1/2 -translate-x-1/2 bottom-3 sm:bottom-4 hidden sm:flex items-center gap-1.5 sm:gap-2 max-w-[85%] flex-wrap justify-center">
            {pipeline.map((step, i) => (
              <React.Fragment key={step}>
                <div className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-md border border-white/30 text-[10px] sm:text-xs font-mono text-white whitespace-nowrap shadow-sm">
                  {step}
                </div>
                {i < pipeline.length - 1 && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80" aria-hidden="true">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {badge && (
          <span className="absolute top-4 right-4 text-[10px] sm:text-xs font-mono tracking-widest px-2 py-1 rounded-md bg-white/20 backdrop-blur-md text-white border border-white/30 shadow-sm">
            {badge}
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6 md:p-8">
        <h4 className="text-xl sm:text-2xl font-bold dark:text-gray-100">{heading}</h4>

        {tagline && (
          <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400 italic">{tagline}</p>
        )}

        <div className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <div>
            <h5 className="text-xs font-mono tracking-widest text-brand-700 dark:text-brand-300 mb-2">CHALLENGE</h5>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{challenge}</p>
          </div>
          <div>
            <h5 className="text-xs font-mono tracking-widest text-brand-700 dark:text-brand-300 mb-2">APPROACH</h5>
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2 leading-relaxed">
              {approach.map((b, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-brand-500 flex-shrink-0">·</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {stack.map((s, i) => (
            <span key={i} className="text-xs font-mono px-2 py-1 rounded-md bg-gray-100 text-gray-700 dark:bg-gray-700/60 dark:text-gray-200">
              {s}
            </span>
          ))}
        </div>

        {note && (
          <p className="mt-5 text-xs text-gray-500 dark:text-gray-400 italic">{note}</p>
        )}
      </div>
    </motion.article>
  );
}

function SkillCard({ label, items, iconPath, index = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.02 }}
      transition={{ delay: reduce ? 0 : index * 0.08, duration: 0.4, ease: "easeOut" }}
      className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-gray-200/60 dark:border-white/10 hover:border-brand-400/60 dark:hover:border-brand-400/50 hover:shadow-xl hover:shadow-brand-500/20 dark:hover:shadow-brand-500/15 transition-[border-color,box-shadow,background-color] duration-300"
    >
      <div className="w-10 h-10 rounded-xl bg-brand-gradient-soft border border-brand-500/30 flex items-center justify-center mb-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-500 dark:text-brand-300" aria-hidden="true">
          <path d={iconPath} />
        </svg>
      </div>

      <h4 className="text-base font-semibold dark:text-gray-100 mb-2">{label}</h4>

      <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-400">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="text-brand-500 mt-0.5 flex-shrink-0">·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ExperienceCard({ period, role, company, location, bullets, current, index = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.01 }}
      transition={{ delay: reduce ? 0 : index * 0.1, duration: 0.4, ease: "easeOut" }}
      className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-gray-200/60 dark:border-white/10 hover:border-brand-400/60 dark:hover:border-brand-400/40 hover:shadow-xl hover:shadow-brand-500/15 transition-[border-color,box-shadow,background-color] duration-300 flex flex-col"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-brand-gradient-soft border border-brand-500/30 flex items-center justify-center flex-shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-500 dark:text-brand-300" aria-hidden="true">
            <path d="M20 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </div>
        {current && (
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest px-2 py-1 rounded-md bg-brand-gradient-soft border border-brand-500/30 text-brand-700 dark:text-brand-300">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
            CURRENT
          </span>
        )}
      </div>

      <div className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 mb-1">{period}</div>
      <h4 className="text-lg font-semibold dark:text-gray-100 leading-tight">{role}</h4>
      <div className="text-sm text-brand-600 dark:text-brand-300 font-medium mt-0.5">{company}</div>
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{location}</div>

      <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2 mt-4 leading-relaxed">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-brand-500 flex-shrink-0">·</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
