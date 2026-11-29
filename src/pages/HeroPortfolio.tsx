import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Award,
  Cpu,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Radio,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FLAGSHIP_ARCHITECTURE,
  HIGHLIGHTS,
  PROFILE,
  ROUTE_META,
  SKILL_GROUPS,
  VALUE_PILLARS,
} from '../data/content';
import { useRouteMeta } from '../hooks/useRouteMeta';
import {
  AKMonogram,
  HeroEmblem,
  MicroFrontendBlueprint,
} from '../components/illustrations/HeroIllustrations';
import { HeroTerminal } from '../components/hero/HeroTerminal';

export default function HeroPortfolio() {
  useRouteMeta(ROUTE_META.hero);
  const prefersReducedMotion = useReducedMotion();

  const [showIntro, setShowIntro] = useState(!prefersReducedMotion);
  const [introStep, setIntroStep] = useState(0);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeArchNode, setActiveArchNode] = useState(FLAGSHIP_ARCHITECTURE.nodes[0].id);

  // Trailer intro sequence
  useEffect(() => {
    if (prefersReducedMotion) {
      setShowIntro(false);
      return;
    }
    if (!showIntro) return;
    const t1 = setTimeout(() => setIntroStep(1), 1200);
    const t2 = setTimeout(() => setIntroStep(2), 2400);
    const t3 = setTimeout(() => setShowIntro(false), 3800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [showIntro, prefersReducedMotion]);

  // Easter egg keyboard shortcut (` or ~) to open hidden HUD terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          setTerminalOpen((v) => !v);
        }
      }
      if (e.key === 'Escape' && showIntro) {
        setShowIntro(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIntro]);

  const selectedArch =
    FLAGSHIP_ARCHITECTURE.nodes.find((n) => n.id === activeArchNode) ??
    FLAGSHIP_ARCHITECTURE.nodes[0];

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 bg-hud-grid selection:bg-sky-400 selection:text-[#060B18]">
      {/* Skippable Movie-Trailer Intro */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03060E] px-6 text-center"
            role="dialog"
            aria-label="Cinematic trailer intro"
          >
            <div className="max-w-3xl space-y-5">
              {introStep === 0 && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="font-hero-mono text-sm sm:text-lg tracking-[0.35em] uppercase text-sky-400"
                >
                  IN A WORLD OF LEGACY CODE…
                </motion.p>
              )}
              {introStep === 1 && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="font-hero-display text-3xl sm:text-5xl font-bold tracking-[0.2em] uppercase text-amber-400"
                >
                  ONE ARCHITECT MODERNIZES THE IMPOSSIBLE
                </motion.p>
              )}
              {introStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-3"
                >
                  <HeroEmblem className="w-20 h-20 mx-auto" />
                  <p className="font-hero-display text-4xl sm:text-7xl font-extrabold tracking-widest uppercase text-white">
                    {PROFILE.name}
                  </p>
                </motion.div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="mt-12 font-hero-mono text-xs uppercase tracking-widest px-4 py-2 rounded-full border border-slate-600 text-slate-300 hover:border-sky-400 hover:text-sky-300"
            >
              Skip Intro [ESC]
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Top HUD Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#060B18]/85 border-b border-sky-500/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <AKMonogram className="w-9 h-9 shrink-0" />
            <span className="font-hero-display text-lg sm:text-xl font-bold tracking-wider uppercase text-white truncate">
              {PROFILE.name}
            </span>
          </div>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 text-xs font-hero-mono uppercase tracking-wider text-slate-300">
            <a href="#origin" className="hover:text-sky-300">Origin</a>
            <a href="#superpowers" className="hover:text-sky-300">Superpowers</a>
            <a href="#power-levels" className="hover:text-sky-300">Power Levels</a>
            <a href="#saga" className="hover:text-sky-300">The Saga</a>
            <a href="#command-centre" className="hover:text-sky-300">Command Centre</a>
            <a href="#signal" className="hover:text-sky-300">Signal</a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              title="Open Secret Terminal (` key)"
              aria-label="Open Secret Terminal"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-sky-500/40 bg-[#0D1528] text-sky-300 hover:border-amber-400 hover:text-amber-300 font-hero-mono text-xs"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">HUD</span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#060B18] font-hero-mono text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download resume (PDF)</span>
              <span className="sm:hidden">Resume</span>
            </a>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-600 hover:border-sky-400 text-slate-200 hover:text-sky-300 font-hero-mono text-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Switch universe</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-20">
        {/* 1. Origin Story */}
        <section id="origin" className="relative rounded-2xl border border-sky-500/30 bg-[#0D1528]/90 p-6 sm:p-10 bg-halftone-dark overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-hero-mono text-xs uppercase tracking-widest">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                {PROFILE.yearsHeadline}
              </div>

              <h1 className="font-hero-display text-4xl sm:text-6xl font-extrabold uppercase tracking-wide text-white leading-none">
                {PROFILE.name}
              </h1>

              <p className="font-hero-mono text-sm sm:text-base text-amber-300">
                {PROFILE.headline}
              </p>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                {PROFILE.executiveProfile}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-sky-400" />
                  {PROFILE.location}
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-sky-300 hover:text-amber-300 underline-offset-4 hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap gap-2 pt-3">
                {HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-md bg-[#060B18] border border-slate-700 text-xs text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center text-center p-6 rounded-xl bg-[#060B18]/80 border border-sky-500/30">
              <HeroEmblem className="w-28 h-28 mb-4" />
              <p className="font-hero-mono text-xs uppercase tracking-widest text-sky-300">
                CODENAME: ARCHITECT SENTINEL
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-600">`</kbd> anytime to open the hidden command terminal.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Superpowers (6 Value Pillars) */}
        <section id="superpowers" aria-labelledby="superpowers-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-amber-400" />
            <h2 id="superpowers-heading" className="font-hero-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wider text-white">
              Superpowers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUE_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.id}
                whileHover={{ y: -4 }}
                className="rounded-xl border border-sky-500/30 bg-[#0D1528] p-5 hover:border-amber-400/70 transition-colors"
              >
                <span className="font-hero-mono text-xs text-sky-400 tracking-widest">
                  {pillar.heroCode}
                </span>
                <h3 className="mt-1 font-hero-display text-2xl font-bold uppercase tracking-wide text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. Power Levels (Grouped Skills) */}
        <section id="power-levels" aria-labelledby="power-levels-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-sky-400" />
            <h2 id="power-levels-heading" className="font-hero-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wider text-white">
              Power Levels
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-slate-700/80 bg-[#0D1528] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-hero-display text-xl font-bold uppercase tracking-wide text-amber-300">
                    {group.category}
                  </h3>
                  <span className="font-hero-mono text-xs text-sky-300">
                    PWR {group.powerLevel}%
                  </span>
                </div>

                <div
                  className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={group.powerLevel}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${group.category} power level`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${group.powerLevel}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400"
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded bg-[#060B18] border border-sky-500/25 font-hero-mono text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. The Saga (9 Experience Missions) */}
        <section id="saga" aria-labelledby="saga-heading" className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-amber-400" />
              <h2 id="saga-heading" className="font-hero-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wider text-white">
                The Saga — Mission Dossiers
              </h2>
            </div>
            <span className="font-hero-mono text-xs uppercase tracking-widest text-slate-400">
              Client names redacted · Sector tags shown
            </span>
          </div>

          <ol className="space-y-5">
            {EXPERIENCE.map((exp) => (
              <li
                key={exp.id}
                className="rounded-xl border border-sky-500/30 bg-[#0D1528] p-5 sm:p-6 hover:border-sky-400 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded bg-amber-400 text-[#060B18] font-hero-mono text-xs font-bold">
                      {exp.chapterNumber}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-sky-500/15 border border-sky-400/40 text-sky-300 font-hero-mono text-xs">
                      {exp.badge}
                    </span>
                    <span className="font-hero-mono text-xs text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <span className="font-hero-mono text-xs uppercase tracking-wider text-amber-300">
                    {exp.employer}
                  </span>
                </div>

                <h3 className="font-hero-display text-2xl sm:text-3xl font-bold text-white tracking-wide">
                  {exp.missionTitle} — <span className="text-sky-300">{exp.role}</span>
                </h3>
                <p className="font-hero-mono text-xs text-slate-400 mt-0.5">
                  Sector / Engagement: {exp.clientLabel}
                </p>

                <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed">
                  {exp.summary}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-[#060B18] border border-slate-700 font-hero-mono text-xs text-sky-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. The Gadget Lab / Command Centre (SVG Blueprint) */}
        <section id="command-centre" aria-labelledby="command-centre-heading" className="space-y-6">
          <div>
            <p className="font-hero-mono text-xs uppercase tracking-widest text-sky-400">
              Flagship Architecture Blueprint
            </p>
            <h2 id="command-centre-heading" className="font-hero-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wider text-white">
              The Gadget Lab / Command Centre
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-300">
              {FLAGSHIP_ARCHITECTURE.subtitle}. Click any subsystem node to inspect.
            </p>
          </div>

          <div className="rounded-2xl border border-sky-500/35 bg-[#0D1528] p-4 sm:p-6 space-y-5">
            <MicroFrontendBlueprint
              activeNode={activeArchNode}
              onSelectNode={setActiveArchNode}
            />

            <div className="rounded-xl bg-[#060B18] border border-amber-400/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-hero-mono text-xs uppercase tracking-widest text-amber-300">
                  INSPECTING NODE // {selectedArch.label}
                </p>
                <p className="mt-1 text-sm text-slate-200">{selectedArch.detail}</p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {FLAGSHIP_ARCHITECTURE.nodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveArchNode(node.id)}
                    className={`px-3 py-1 rounded-md font-hero-mono text-xs border transition-colors ${
                      activeArchNode === node.id
                        ? 'bg-amber-400 text-[#060B18] border-amber-400 font-bold'
                        : 'bg-[#0D1528] text-slate-300 border-slate-700 hover:border-sky-400'
                    }`}
                  >
                    {node.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6 & 7. Medals of Honour & Training Academy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section aria-labelledby="medals-heading" className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-amber-400" />
              <h2 id="medals-heading" className="font-hero-display text-3xl font-extrabold uppercase tracking-wider text-white">
                Medals of Honour
              </h2>
            </div>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="rounded-xl border border-slate-700/80 bg-[#0D1528] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <div>
                    <p className="font-semibold text-white text-sm sm:text-base">{cert.title}</p>
                    <p className="text-xs text-slate-400">{cert.issuer}</p>
                  </div>
                  <span className="font-hero-mono text-xs text-amber-300 shrink-0">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="academy-heading" className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-sky-400" />
              <h2 id="academy-heading" className="font-hero-display text-3xl font-extrabold uppercase tracking-wider text-white">
                Training Academy
              </h2>
            </div>
            <ul className="space-y-4">
              {EDUCATION.map((edu) => (
                <li
                  key={edu.degree}
                  className="rounded-xl border border-sky-500/30 bg-[#0D1528] p-5 space-y-1"
                >
                  <span className="font-hero-mono text-xs text-amber-300">{edu.period}</span>
                  <h3 className="font-hero-display text-2xl font-bold text-white">{edu.degree}</h3>
                  <p className="text-sm text-slate-300">{edu.institution}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 8. Send the Signal (Contact) */}
        <section
          id="signal"
          aria-labelledby="signal-heading"
          className="rounded-2xl border-2 border-sky-400/50 bg-gradient-to-br from-[#0D1528] to-[#081226] p-6 sm:p-10 text-center space-y-5 shadow-hero-glow"
        >
          <Radio className="w-10 h-10 text-amber-400 mx-auto" />
          <h2 id="signal-heading" className="font-hero-display text-3xl sm:text-5xl font-extrabold uppercase tracking-wider text-white">
            Send the Signal
          </h2>
          <p className="max-w-xl mx-auto text-slate-300 text-sm sm:text-base">
            Need a Technical or Solution Architect to modernize a legacy platform, lead a Micro-Frontend migration, or accelerate delivery with AI? Open a direct comms channel.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-400 hover:bg-amber-400 text-[#060B18] font-hero-display text-xl font-extrabold uppercase tracking-wider transition-colors"
            >
              <Mail className="w-5 h-5" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-sky-400/50 hover:border-amber-400 text-slate-100 font-hero-mono text-sm"
            >
              LinkedIn <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-sky-400/50 hover:border-amber-400 text-slate-100 font-hero-mono text-sm"
            >
              GitHub <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs font-hero-mono text-slate-400">
        {PROFILE.name} · {PROFILE.location} ·{' '}
        <Link to="/cartoons" className="text-amber-300 hover:underline">
          Visit the Cartoons Universe →
        </Link>
      </footer>

      <HeroTerminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}
