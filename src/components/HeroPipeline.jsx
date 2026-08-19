import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * The hero visual: the actual 3-stage evidence pipeline behind the CAR-T
 * platform, drawn as a live diagram.
 *
 * Replaces the previous three.js scene, which cost 918 kB (245 kB gzip) to
 * render a decorative wireframe sphere that said nothing about the work.
 * Built from the shared .card primitives so it themes with everything else.
 */

const STAGES = [
  {
    n: '01',
    name: 'Retrieve',
    detail: 'FAISS · MedCPT embeddings',
    note: 'top-12 passages',
  },
  {
    n: '02',
    name: 'Extract',
    detail: 'BioMistral-7B · LoRA',
    note: '+25% domain acc.',
  },
  {
    n: '03',
    name: 'Synthesize',
    detail: 'Llama 3.3 · 5-model fallback',
    note: '~2.5s p95',
  },
];

function Connector({ reduce }) {
  return (
    <div className="flex justify-center py-1.5" aria-hidden="true">
      <svg width="10" height="26" viewBox="0 0 10 26" fill="none" className="overflow-visible">
        <line
          x1="5"
          y1="0"
          x2="5"
          y2="26"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.45"
          className={`stroke-accent ${reduce ? '' : 'animate-flow'}`}
        />
        <circle cx="5" cy="13" r="2.5" strokeOpacity="0" className="fill-accent animate-node" />
      </svg>
    </div>
  );
}

export default function HeroPipeline({ className = '' }) {
  const reduce = useReducedMotion();

  const rise = (delay) =>
    reduce
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <div
      className={`relative rounded-3xl border border-hairline/[0.08] bg-surface/70 backdrop-blur-xl
                  shadow-float p-4 sm:p-5 overflow-hidden ${className}`}
      role="img"
      aria-label="Diagram of a three-stage biomedical evidence pipeline: a patient question is answered by retrieving passages with FAISS and MedCPT embeddings, extracting facts with a LoRA-fine-tuned BioMistral-7B, then synthesizing a cited answer with Llama 3.3 behind a five-model fallback chain."
    >
      {/* Blueprint grid, faded out toward the bottom */}
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-70 pointer-events-none" aria-hidden="true" />

      <div className="relative" aria-hidden="true">
        {/* --- Query --------------------------------------------------- */}
        <motion.div {...rise(0.05)} className="card px-4 py-3">
          <div className="eyebrow mb-1.5">Query</div>
          <div className="font-mono text-[13px] text-ink leading-snug">
            &ldquo;Is CAR-T an option after relapse?&rdquo;
            <span className="inline-block w-[7px] h-[15px] bg-accent align-[-2px] ml-1 animate-caret" />
          </div>
        </motion.div>

        <Connector reduce={reduce} />

        {/* --- Stages -------------------------------------------------- */}
        {STAGES.map((s, i) => (
          <React.Fragment key={s.n}>
            <motion.div {...rise(0.15 + i * 0.1)} className="card px-4 py-3">
              <div className="flex items-start gap-3">
                <span className="font-mono text-[10px] text-accent pt-1 tabular-nums shrink-0">
                  {s.n}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-ink">{s.name}</span>
                    <span className="chip shrink-0 whitespace-nowrap">{s.note}</span>
                  </div>
                  <div className="font-mono text-[11px] text-ink-subtle mt-1 truncate">
                    {s.detail}
                  </div>
                </div>
              </div>
            </motion.div>
            {i < STAGES.length - 1 && <Connector reduce={reduce} />}
          </React.Fragment>
        ))}

        <Connector reduce={reduce} />

        {/* --- Answer --------------------------------------------------- */}
        <motion.div
          {...rise(0.5)}
          className="relative rounded-2xl px-4 py-3 border border-accent/40
                     bg-accent-tint/[0.07] shadow-glow"
        >
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="eyebrow text-accent">Grounded answer</span>
          </div>
          <div className="text-[13px] text-ink leading-snug">
            Cited from retrieved evidence, never free-form.
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {['NCCN §4.2', 'PubMed', 'iCliniq'].map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
