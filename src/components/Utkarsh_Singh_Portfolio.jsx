/* Utkarsh_Singh_Portfolio.jsx (patched with dark variants) */
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import ChatButton from './ChatButton';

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
const PROFILE_PHOTO = '/profile.jpg';

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [chatOpened, setChatOpened] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-800 dark:from-gray-900 dark:to-black dark:text-gray-100 antialiased transition-colors duration-300">
      <header className={`sticky top-0 z-30 transition-colors duration-300 ${scrolled ? 'bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border-b border-gray-200/60 dark:border-white/5' : ''}`}>
        <div className="max-w-6xl mx-auto p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-emerald-400">
              <img src={PROFILE_PHOTO} alt="Utkarsh Singh" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Utkarsh Singh</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">AI Engineer · Cellogen Therapeutics</p>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            <a href="#projects" className="text-sm hover:text-emerald-400">Projects</a>
            <a href="#experience" className="text-sm hover:text-emerald-400">Experience</a>
            <a href="#skills" className="text-sm hover:text-emerald-400">Skills</a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="text-sm hover:text-emerald-400">Resume</a>
            <a href="#contact" className="ml-4 inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 text-sm">Contact</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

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

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center p-6 py-16 md:py-24">
          <div>
            <motion.div
              initial={reduce ? false : { y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.1, duration: 0.4 }}
              className="flex items-center gap-2 text-xs font-mono tracking-widest text-emerald-400 mb-4"
            >
              <span className="inline-block w-1 h-1 bg-emerald-400" aria-hidden="true" />
              AI ENGINEER · GREATER NOIDA
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              {["Building", "production", "GenAI", "systems."].map((word, i) => (
                <motion.span
                  key={i}
                  initial={reduce ? false : { y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: reduce ? 0 : 0.25 + i * 0.08, duration: 0.45, ease: "easeOut" }}
                  className="inline-block mr-3"
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <motion.p
              initial={reduce ? false : { y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.7, duration: 0.45 }}
              className="mt-6 text-lg text-gray-600 max-w-xl dark:text-gray-300 leading-relaxed"
            >
              AI Engineer at Cellogen Therapeutics. Currently shipping domain-specific medical AI — RAG pipelines, LoRA-fine-tuned biomedical LLMs, agentic workflows.
            </motion.p>

            <motion.div
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.85, type: "spring", stiffness: 220, damping: 18 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-chat'))}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/40 text-sm font-medium shadow-md transition-all"
              >
                Ask my AI →
              </button>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg ring-1 ring-gray-300 hover:ring-emerald-400 hover:text-emerald-400 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/10 text-sm font-medium dark:ring-gray-700 dark:text-gray-200 transition-colors"
              >
                View resume
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: reduce ? 0 : 1.1 } }
              }}
              className="mt-10 grid grid-cols-3 gap-3 max-w-md"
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
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 mb-6">
          CURRENTLY SHIPPING
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
      <section id="projects" className="max-w-6xl mx-auto p-6 py-12 md:py-16">
        <SectionTitle title="Featured Projects" subtitle="Case studies of production AI work and backend systems built end-to-end." />

        <div className="mt-8 space-y-6">
          <ProjectCard
            title="CAR-T AI Agent Platform"
            tagline="Multi-portal medical AI for CAR-T cell therapy"
            badge="PRODUCTION"
            challenge="Clinical-grade reliability for medical Q&A; graceful LLM degradation under rate limits; role-isolated retrieval (Patient vs Researcher vs Clinician)."
            approach={[
              "3-layer hybrid RAG: FAISS retrieval over MedCPT biomedical embeddings → BioMistral 7B as a domain-specific fact extractor → 6-model Groq fallback chain for graceful degradation",
              "Three role-isolated portals (Patient, Researcher, Clinician) with separate FAISS indices; Clinician portal grounded in 6 NCCN guideline PDFs",
              "Fine-tuned BioMistral 7B with LoRA on a curated CAR-T corpus (PubMedQA, MedQA-USMLE, iCliniq + 41 synthetic Q&A pairs); eval_loss 1.026 → 1.014 via custom Trainer loop after diagnosing TRL/SFTTrainer incompatibilities",
              "Built AutoResearch — autonomous hyperparameter-optimization agent that proposes, runs, and evaluates LoRA experiments end-to-end"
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
      <section id="experience" className="bg-white/80 py-12 dark:bg-black/20">
        <div className="max-w-6xl mx-auto p-6">
          <SectionTitle title="Experience" subtitle="Where I've shipped impact" />

          <div className="mt-8 space-y-6">
            <TimelineItem
              period="Mar 2026 – Present"
              role="AI Engineer — Cellogen Therapeutics"
              location="Noida, India"
              bullets={[
                "Building CAR-T AI Agent Platform — multi-portal medical AI system (Patient, Researcher, Clinician) with isolated FAISS indices and a 3-layer hybrid RAG pipeline.",
                "Fine-tuned BioMistral 7B with LoRA on a curated CAR-T corpus; cut eval_loss 1.026 → 1.014 via custom Trainer loop.",
                "Built AutoResearch — autonomous hyperparameter-optimization agent for LoRA fine-tuning experiments.",
              ]}
            />

            <TimelineItem
              period="Nov 2025 – Feb 2026"
              role="AI Engineering Transition — Independent Learning"
              location="Greater Noida, India"
              bullets={[
                "Built Hybrid RAG Service end-to-end (Python · FastAPI · LangChain · Pinecone · Ragas evals).",
                "Deepened PyTorch and Transformers fundamentals before joining Cellogen as AI Engineer.",
              ]}
            />

            <TimelineItem
              period="Feb 2025 – Oct 2025"
              role="Software Engineer — MindNerves Technologies"
              location="Pune, India"
              bullets={[
                "Back-end engineering for a US food-delivery platform — geolocation-based discovery, real-time order tracking.",
                "Optimized REST APIs — 35% faster responses.",
                "Integrated PostGIS geosearch for accurate delivery routing.",
              ]}
            />

            <TimelineItem
              period="May 2024 – Jan 2025"
              role="Software Engineer — SVAM International Inc."
              location="Noida, India"
              bullets={[
                "Back-end development for US-targeted mobile app.",
                "Optimized DB queries and API responses — load times down 40%.",
                "Fixed critical bugs raising app stability by 30%.",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto p-6 py-12 md:py-16">
        <SectionTitle title="Tech Stack" subtitle="AI/ML, backend, and infrastructure — tools I reach for to ship production systems." />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <SkillColumn
            index={0}
            label="AI / ML"
            primary={["Python", "PyTorch", "RAG", "LangChain"]}
            secondary={["Transformers", "PEFT", "LoRA", "OpenAI", "Pinecone", "FAISS", "Hugging Face", "BioMistral", "Groq"]}
            tertiary={["MedCPT", "ChromaDB", "pgvector", "BM25", "Ragas", "LangSmith"]}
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
      <section id="contact" className="max-w-6xl mx-auto p-6">
        <SectionTitle title="Contact" subtitle="Let's work together — I'm open to product and startup roles" />

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={reduce ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-4"
          >
            <p className="text-gray-600 dark:text-gray-300">Prefer email? Reach me at <a className="text-emerald-600 dark:text-emerald-300" href="mailto:utkarshsingh4345@gmail.com">utkarshsingh4345@gmail.com</a></p>

            <div className="bg-white rounded-xl p-4 ring-1 ring-gray-100 shadow-sm dark:bg-gray-800 dark:ring-gray-700 dark:shadow-none">
              <h4 className="font-semibold dark:text-gray-100">Availability</h4>
              <p className="text-sm text-gray-500 mt-2 dark:text-gray-300">Open to full-time product roles. Based in Noida / India — willing to relocate for the right opportunity.</p>

              <div className="mt-4 flex gap-2">
                <a href="https://github.com/utkarshsingh-8" target="_blank" rel="noreferrer" className="px-3 py-2 ring-1 ring-gray-100 rounded-md dark:ring-gray-700">GitHub</a>
                <a href="https://www.linkedin.com/in/utkarsh-singh--" target="_blank" rel="noreferrer" className="px-3 py-2 ring-1 ring-gray-100 rounded-md dark:ring-gray-700">LinkedIn</a>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={reduce ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: reduce ? 0 : 0.1, duration: 0.4, ease: "easeOut" }}
            action="https://formspree.io/f/xvgvgjyd"
            method="POST"
            className="bg-white rounded-xl p-6 ring-1 ring-gray-100 shadow-sm dark:bg-gray-800 dark:ring-gray-700 dark:shadow-none transition-colors duration-300"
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

      <footer className="max-w-6xl mx-auto p-6 text-center text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Utkarsh Singh — Built with care.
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
  const match = typeof value === 'string' && value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const renderedValue = match ? (
    <>
      <AnimatedNumber to={parseFloat(match[1])} decimals={match[1].includes('.') ? 1 : 0} />
      {match[2]}
    </>
  ) : value;

  return (
    <div className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-xl p-3 shadow-lg shadow-emerald-500/5 hover:shadow-emerald-500/20 hover:border-emerald-400/50 dark:hover:border-emerald-400/40 hover:scale-[1.02] transition-all">
      <div className="text-xs text-gray-500 dark:text-gray-400">{title}</div>
      <div className="text-lg font-semibold dark:text-gray-100">{renderedValue}</div>
    </div>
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
      <h3 className="text-2xl font-bold dark:text-gray-100">{title}</h3>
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
  const inner = (
    <>
      <div className="text-xs font-mono tracking-widest text-emerald-500 mb-3">{label}</div>
      <h4 className="font-semibold dark:text-gray-100">{title}</h4>
      <p className="text-sm text-gray-600 mt-2 dark:text-gray-400">{desc}</p>
    </>
  );
  const baseClass = "block bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-xl p-5 transition-all";
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={`${baseClass} hover:border-emerald-400/60 dark:hover:border-emerald-400/50 hover:bg-white/80 dark:hover:bg-zinc-900/55 hover:backdrop-blur-2xl`}>
        {inner}
      </a>
    );
  }
  return <div className={baseClass}>{inner}</div>;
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
      whileHover={{ y: -2 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-2xl p-6 md:p-8 ring-1 ring-gray-100 dark:bg-gray-800 dark:ring-gray-700 transition-shadow hover:shadow-lg dark:hover:shadow-none"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h4 className="text-2xl font-bold dark:text-gray-100">{heading}</h4>
        {badge && (
          <span className="text-xs font-mono tracking-widest px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20">
            {badge}
          </span>
        )}
      </div>

      {tagline && (
        <p className="mt-2 text-gray-500 dark:text-gray-400 italic">{tagline}</p>
      )}

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h5 className="text-xs font-mono tracking-widest text-emerald-500 mb-2">CHALLENGE</h5>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{challenge}</p>
        </div>
        <div>
          <h5 className="text-xs font-mono tracking-widest text-emerald-500 mb-2">APPROACH</h5>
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
      transition={{ delay: reduce ? 0 : index * 0.1, duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-2xl p-6 ring-1 ring-gray-100 dark:bg-gray-800 dark:ring-gray-700"
    >
      <h4 className="text-xs font-mono tracking-widest text-emerald-500 mb-5">{label}</h4>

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
      className="relative pl-8"
    >
      <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-emerald-600 ring-2 ring-white dark:ring-gray-900" />
      <div className="text-sm text-gray-500 dark:text-gray-400">{period} • {location}</div>
      <div className="font-semibold mt-1 dark:text-gray-100">{role}</div>
      <ul className="text-sm text-gray-600 mt-2 list-disc list-inside space-y-1 dark:text-gray-300">
        {bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    </motion.div>
  );
}
