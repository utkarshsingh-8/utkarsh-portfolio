/* Utkarsh_Singh_Portfolio.jsx (patched with dark variants) */
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, useReducedMotion, useInView, AnimatePresence } from 'framer-motion';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import ThemeToggle from './ThemeToggle';
import ChatButton from './ChatButton';
import Avatar from './Avatar';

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
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 ring-emerald-400 shadow-lg shadow-emerald-500/20 flex-shrink-0">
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
            <a href="#projects" className="text-sm hover:text-emerald-400">Projects</a>
            <a href="#experience" className="text-sm hover:text-emerald-400">Experience</a>
            <a href="#skills" className="text-sm hover:text-emerald-400">Skills</a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="text-sm hover:text-emerald-400">Resume</a>
            <a href="#contact" className="ml-4 inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 text-sm">Contact</a>
            <ThemeToggle />
          </nav>

          <div className="flex md:hidden items-center gap-2 flex-shrink-0">
            <ThemeToggle />
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg ring-1 ring-gray-300 dark:ring-gray-700 hover:ring-emerald-400 hover:text-emerald-400 transition-colors"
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
                className="md:hidden absolute left-3 right-3 top-full mt-2 z-30 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-2xl shadow-2xl shadow-emerald-500/10 p-2"
                aria-label="Mobile navigation"
              >
                {[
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
                    className="block px-4 py-3 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-500 transition-colors text-base font-medium dark:text-gray-100"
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
            <div className="aurora-blob-1 absolute top-[8%] left-[12%] w-[600px] h-[600px] rounded-full bg-emerald-500/15 dark:bg-emerald-500/25 blur-[120px]" />
            <div className="aurora-blob-2 absolute top-[18%] right-[8%] w-[600px] h-[600px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 blur-[120px]" />
            <div className="aurora-blob-3 absolute bottom-[10%] left-[28%] w-[600px] h-[600px] rounded-full bg-sky-500/10 dark:bg-sky-500/15 blur-[120px]" />
            <div className="aurora-blob-4 absolute bottom-[18%] right-[18%] w-[500px] h-[500px] rounded-full bg-emerald-400/10 dark:bg-emerald-400/20 blur-[100px]" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center px-4 sm:px-6 py-10 sm:py-16 md:py-24">
          <div>
            <motion.div
              initial={reduce ? false : { y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.1, duration: 0.4 }}
              className="flex items-center gap-2 text-xs font-mono tracking-widest text-emerald-700 dark:text-emerald-400 mb-4"
            >
              <span className="inline-block w-1 h-1 bg-emerald-400" aria-hidden="true" />
              AI ENGINEER · GREATER NOIDA
            </motion.div>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              {["Building", "production", "GenAI", "systems."].map((word, i) => (
                <motion.span
                  key={i}
                  initial={reduce ? false : { y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: reduce ? 0 : 0.25 + i * 0.08, duration: 0.45, ease: "easeOut" }}
                  className="inline-block mr-2 sm:mr-3"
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
              AI Engineer at Cellogen Therapeutics. Currently shipping domain-specific medical AI — RAG pipelines, LoRA-fine-tuned biomedical LLMs, agentic workflows.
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
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/40 text-sm font-medium shadow-md transition-all"
              >
                Ask my AI →
              </button>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg ring-1 ring-gray-300 hover:ring-emerald-400 hover:text-emerald-400 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/10 text-sm font-medium dark:ring-gray-700 dark:text-gray-200 transition-colors"
              >
                View resume
              </a>

              <a
                href="https://github.com/utkarshsingh-8"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub — @utkarshsingh-8"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg ring-1 ring-gray-300 hover:ring-emerald-400 hover:text-emerald-400 hover:bg-emerald-500/10 dark:ring-gray-700 dark:text-gray-200 transition-colors"
              >
                <SiGithub className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/utkarsh-singh80"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn — utkarsh-singh80"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg ring-1 ring-gray-300 hover:ring-emerald-400 hover:text-emerald-400 hover:bg-emerald-500/10 dark:ring-gray-700 dark:text-gray-200 transition-colors"
              >
                <SiLinkedin className="w-5 h-5" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: reduce ? 0 : 1.1 } }
              }}
              className="mt-8 sm:mt-10 grid grid-cols-3 gap-2 sm:gap-3 max-w-md"
            >
              {[
                { title: "Experience", value: "1.5+ yrs" },
                { title: "Stack", value: "Python · AI" },
                { title: "Status", value: "Open to AI roles" }
              ].map((s) => (
                <motion.div
                  key={s.title}
                  variants={{
                    hidden: reduce ? {} : { y: 14, opacity: 0 },
                    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } }
                  }}
                >
                  <Stat title={s.title} value={s.value} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="absolute -right-12 top-8 w-72 h-72 rounded-full opacity-30 blur-3xl bg-emerald-500 hidden md:block"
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
          </div>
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
        <SectionTitle title="Featured Projects" subtitle="Case studies of production AI work and backend systems built end-to-end." />

        <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
          <ProjectCard
            title="CAR-T AI Agent Platform"
            tagline="Multi-portal medical AI for CAR-T cell therapy"
            badge="PRODUCTION"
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
            title="Hybrid RAG Service"
            tagline="Production RAG with hybrid retrieval, evals, and observability"
            badge="OPEN SOURCE"
            challenge="Most open-source RAG demos lack evals, caching, and observability — built one that ships."
            approach={[
              "End-to-end RAG with recursive + semantic chunking, OpenAI embeddings, Pinecone vector store",
              "Hybrid retrieval combining BM25, dense vectors, and bge-reranker",
              "Ragas eval suite running in CI tracking context precision, faithfulness, and answer relevance",
              "Redis semantic cache (cosine > 0.95) for repeat-query acceleration",
              "Streaming FastAPI endpoint with token-level citations",
              "Docker + Fly.io deployment with LangSmith tracing"
            ]}
            stack={["Python", "FastAPI", "LangChain", "OpenAI", "Pinecone", "Redis", "Docker", "Ragas", "LangSmith", "Fly.io"]}
            link="https://github.com/utkarshsingh-8"
          />

          <ProjectCard
            title="Scalable E-commerce Microservices"
            tagline="4-service event-driven backend with at-least-once delivery"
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
      <section id="experience" className="bg-white/80 py-10 sm:py-12 dark:bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionTitle title="Experience" subtitle="Where I've shipped impact" />

          <div className="mt-6 sm:mt-8 space-y-5 sm:space-y-6">
            <TimelineItem
              period="Mar 2026 – Present"
              role="AI Engineer — Cellogen Therapeutics"
              location="Noida, India"
              bullets={[
                "Building CAR-T AI Agent Platform — multi-portal medical AI system (Patient, Researcher, Clinician) with isolated FAISS indices and a 3-layer hybrid RAG pipeline.",
                "Fine-tuned BioMistral 7B with LoRA on a curated CAR-T corpus; cut eval_loss 1.026 → 1.014 via custom Trainer loop on RTX PRO 6000 Blackwell (98GB VRAM).",
                "Built AutoResearch — autonomous hyperparameter-optimization agent for LoRA fine-tuning experiments with retry-aware JSON parsing and timeout handling.",
              ]}
            />

            <TimelineItem
              period="Feb 2025 – Oct 2025"
              role="Software Engineer — MindNerves Technologies"
              location="Pune, India"
              bullets={[
                "Shipped backend for SmoochBox (US food-delivery) — owned location-based restaurant discovery, cart, checkout, and real-time order tracking.",
                "Cut p95 API latency 35% via Redis read-through caching, N+1 elimination, and composite Postgres indexes.",
                "Built geolocation search with PostGIS + Redis GEO — discovery query time dropped from ~420ms to ~180ms across regions.",
              ]}
            />

            <TimelineItem
              period="May 2024 – Jan 2025"
              role="Software Engineer — SVAM International Inc."
              location="Noida, India"
              bullets={[
                "Built REST services on Node.js + Express + MongoDB for a US event-discovery platform (show listings, ticketing, venue management).",
                "Reduced API response time 40% via query refactoring, compound indexes, and pagination on hot endpoints.",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <SectionTitle title="Tech Stack" subtitle="AI/ML, backend, and infrastructure — tools I reach for to ship production systems." />

        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <SkillColumn
            index={0}
            label="AI / ML"
            primary={["Python", "PyTorch", "RAG", "LangChain"]}
            secondary={["Transformers", "PEFT", "LoRA", "BioMistral 7B", "Llama 3.3", "Qwen3-32B", "Claude", "GPT-4", "OpenAI", "Anthropic", "Groq", "Hugging Face"]}
            tertiary={["FAISS", "Pinecone", "MedCPT", "ChromaDB", "pgvector", "BM25", "Ragas", "LangSmith", "GPT-OSS"]}
          />
          <SkillColumn
            index={1}
            label="BACKEND"
            primary={["FastAPI", "Node.js", "PostgreSQL", "Redis"]}
            secondary={["Flask", "Express", "Gunicorn", "MongoDB", "MySQL", "REST", "JWT", "WebSockets"]}
            tertiary={["RabbitMQ", "SQLite", "Mongoose"]}
          />
          <SkillColumn
            index={2}
            label="CLOUD / INFRA"
            primary={["AWS", "Docker"]}
            secondary={["GitHub Actions", "CI/CD", "CUDA", "Vercel", "Cloudflare Tunnel"]}
            tertiary={["Lambda", "S3", "EC2", "SQS", "ECS", "Fly.io", "Render"]}
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <SectionTitle title="Contact" subtitle="Let's work together — I'm open to product and startup roles" />

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
          <motion.div
            initial={reduce ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-4"
          >
            <p className="text-gray-600 dark:text-gray-300">Prefer email? Reach me at <a className="text-emerald-600 dark:text-emerald-300" href="mailto:utkarshsingh4345@gmail.com">utkarshsingh4345@gmail.com</a></p>

            <motion.div
              whileHover={reduce ? undefined : { y: -4, scale: 1.01 }}
              className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-xl p-5 border border-gray-200/60 dark:border-white/10 hover:border-emerald-400/60 dark:hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-500/15 transition-[border-color,box-shadow,background-color] duration-300"
            >
              <h4 className="font-semibold dark:text-gray-100">Availability</h4>
              <p className="text-sm text-gray-500 mt-2 dark:text-gray-300">Open to full-time product roles. Based in Noida / India — willing to relocate for the right opportunity.</p>

              <div className="mt-4 flex gap-2">
                <a href="https://github.com/utkarshsingh-8" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-gray-200/60 dark:border-white/10 hover:border-emerald-400/60 hover:text-emerald-400 transition-colors text-sm">
                  <SiGithub className="w-4 h-4" aria-hidden="true" /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/utkarsh-singh80" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-gray-200/60 dark:border-white/10 hover:border-emerald-400/60 hover:text-emerald-400 transition-colors text-sm">
                  <SiLinkedin className="w-4 h-4" aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.form
            initial={reduce ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: reduce ? 0 : 0.1, duration: 0.4, ease: "easeOut" }}
            action="https://formspree.io/f/xvgvgjyd"
            method="POST"
            whileHover={reduce ? undefined : { y: -4, scale: 1.005 }}
            className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/10 hover:border-emerald-400/40 dark:hover:border-emerald-400/30 hover:shadow-xl hover:shadow-emerald-500/10 transition-[border-color,box-shadow,background-color] duration-300"
          >
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
              Name
            </label>
            <input
              name="name"
              required
              className="mt-1 block w-full rounded-md border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm p-2 placeholder-gray-400 dark:placeholder-gray-400"
              placeholder="Your name"
            />

            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mt-4">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              className="mt-1 block w-full rounded-md border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm p-2 placeholder-gray-400 dark:placeholder-gray-400"
              placeholder="you@company.com"
            />

            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mt-4">
              Message
            </label>
            <textarea
              name="message"
              required
              className="mt-1 block w-full rounded-md border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm p-2 placeholder-gray-400 dark:placeholder-gray-400"
              rows={4}
              placeholder="Tell me about the role…"
            />

            <div className="mt-4 flex items-center justify-between">
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md shadow-md transition-colors duration-200"
              >
                Send
              </button>
              <div className="text-xs text-gray-400 dark:text-gray-500">
                Responses within 48 hours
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
      className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-xl p-2.5 sm:p-3 shadow-lg shadow-emerald-500/5 hover:shadow-emerald-500/25 hover:border-emerald-400/60 dark:hover:border-emerald-400/40 transition-[border-color,box-shadow] duration-300">
      <div className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{title}</div>
      <div className="text-sm sm:text-base md:text-lg font-semibold dark:text-gray-100 leading-snug">{renderedValue}</div>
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
          <span className="text-zinc-500">$</span> <span className="text-emerald-400">ask</span> <span className="text-zinc-300">"what is Utkarsh building right now?"</span>
        </div>
        <div className="mt-3 text-zinc-200">
          Building <span className="text-emerald-400">CAR-T AI Agent Platform</span> — multi-portal medical AI with 3-layer hybrid RAG, LoRA fine-tuning, and an autonomous research agent.
          <span className="ml-1 inline-block w-2 h-4 bg-emerald-400 animate-pulse align-middle" />
        </div>
      </div>
    </motion.div>
  );
}

function ShippingCard({ label, title, desc, href }) {
  const reduce = useReducedMotion();
  const inner = (
    <>
      <div className="text-xs font-mono tracking-widest text-emerald-700 dark:text-emerald-400 mb-3">{label}</div>
      <h4 className="font-semibold dark:text-gray-100">{title}</h4>
      <p className="text-sm text-gray-600 mt-2 dark:text-gray-400">{desc}</p>
    </>
  );
  const baseClass = "block bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-xl p-4 sm:p-5 hover:border-emerald-400/60 dark:hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-500/15 dark:hover:shadow-emerald-500/10 transition-[border-color,box-shadow,background-color] duration-300";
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

function ProjectCard({ title, tagline, challenge, approach, stack, link, note, badge }) {
  const reduce = useReducedMotion();
  const heading = link ? (
    <a href={link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors">
      <span>{title}</span>
      <span className="text-emerald-500 text-base">↗</span>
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
      className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-2xl p-5 sm:p-6 md:p-8 border border-gray-200/60 dark:border-white/10 hover:border-emerald-400/60 dark:hover:border-emerald-400/40 hover:shadow-2xl hover:shadow-emerald-500/15 dark:hover:shadow-emerald-500/10 transition-[border-color,box-shadow,background-color] duration-300"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
        <h4 className="text-xl sm:text-2xl font-bold dark:text-gray-100">{heading}</h4>
        {badge && (
          <span className="text-xs font-mono tracking-widest px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20">
            {badge}
          </span>
        )}
      </div>

      {tagline && (
        <p className="mt-2 text-gray-500 dark:text-gray-400 italic">{tagline}</p>
      )}

      <div className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <div>
          <h5 className="text-xs font-mono tracking-widest text-emerald-700 dark:text-emerald-400 mb-2">CHALLENGE</h5>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{challenge}</p>
        </div>
        <div>
          <h5 className="text-xs font-mono tracking-widest text-emerald-700 dark:text-emerald-400 mb-2">APPROACH</h5>
          <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2 leading-relaxed">
            {approach.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-emerald-500 flex-shrink-0">·</span>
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
    </motion.article>
  );
}

function SkillColumn({ label, primary, secondary, tertiary, index = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.01 }}
      transition={{ delay: reduce ? 0 : index * 0.1, duration: 0.4, ease: "easeOut" }}
      className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-gray-200/60 dark:border-white/10 hover:border-emerald-400/60 dark:hover:border-emerald-400/40 hover:shadow-2xl hover:shadow-emerald-500/15 dark:hover:shadow-emerald-500/10 transition-[border-color,box-shadow,background-color] duration-300"
    >
      <h4 className="text-xs font-mono tracking-widest text-emerald-700 dark:text-emerald-400 mb-4 sm:mb-5">{label}</h4>

      <div className="flex flex-wrap gap-x-3 gap-y-2 text-base font-semibold dark:text-gray-100 mb-4">
        {primary.map((s) => <span key={s}>{s}</span>)}
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-gray-700 dark:text-gray-300 mb-4">
        {secondary.map((s) => <span key={s}>{s}</span>)}
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-2 text-xs text-gray-500 dark:text-gray-500">
        {tertiary.map((s) => <span key={s}>{s}</span>)}
      </div>
    </motion.div>
  );
}

function TimelineItem({ period, role, location, bullets }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative pl-6 sm:pl-8"
    >
      <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-emerald-600 ring-2 ring-white dark:ring-gray-900" />
      <div className="text-sm text-gray-500 dark:text-gray-400">{period} • {location}</div>
      <div className="font-semibold mt-1 dark:text-gray-100">{role}</div>
      <ul className="text-sm text-gray-600 mt-2 list-disc list-inside space-y-1 dark:text-gray-300">
        {bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    </motion.div>
  );
}
